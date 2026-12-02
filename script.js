const courses = [
    {
        code: "IVB10504",
        name: "2D ANIMATION",
        category: "Bachelor of Game Development Technology with Honours",
        pdf: "syllabus/BGD/IVB10504_2D_ANIMATION.pdf"
    },
    {
        code: "IVB20104",
        name: "3D GAME ANIMATION",
        category: "Bachelor of Game Development Technology with Honours",
        pdf: "syllabus/BGD/IVB20104_3D_GAME_ANIMATION.pdf"
    },
    {
        code: "IVB10604",
        name: "3D GAME MODELLING",
        category: "Bachelor of Game Development Technology with Honours",
        pdf: "syllabus/BGD/IVB10604_3D_GAME_MODELLING.pdf"
    },
    {
        code: "IVB40704",
        name: "ARTIFICIAL INTELLIGENCE FOR GAMES",
        category: "Bachelor of Game Development Technology with Honours",
        pdf: "syllabus/BGD/IVB40704_ARTIFICIAL_INTELLIGENCE_FOR_GAMES.pdf"
    },
    {
        code: "IEB10504",
        name: "BUSINESS PROCESS MANAGEMENT",
        category: "Bachelor of Game Development Technology with Honours",
        pdf: "syllabus/BGD/IEB10504_BUSINESS_PROCESS_MANAGEMENT.pdf"
    },
    {
        code: "IVB10404",
        name: "CHARACTER DESIGN",
        category: "Bachelor of Game Development Technology with Honours",
        pdf: "syllabus/BGD/IVB10404_CHARACTER_DESIGN.pdf"
    },
    {
        code: "IVB40604",
        name: "COLLABORATIVE TOOLS FOR GAMES",
        category: "Bachelor of Game Development Technology with Honours",
        pdf: "syllabus/BGD/IVB40604_COLLABORATIVE_TOOLS_FOR_GAMES.pdf"
    },
    {
        code: "IVB40104",
        name: "CONCEPT ART FOR GAMES",
        category: "Bachelor of Game Development Technology with Honours",
        pdf: "syllabus/BGD/IVB40104_CONCEPT_ART_FOR_GAMES.pdf"
    },
    {
        code: "IMB12003",
        name: "DIGITAL GRAPHIC DESIGN",
        category: "Bachelor of Game Development Technology with Honours",
        pdf: "syllabus/BGD/IMB12003_DIGITAL_GRAPHIC_DESIGN.pdf"
    },
    {
        code: "IAB10903",
        name: "DIGITAL PHOTOGRAPHY",
        category: "Bachelor of Game Development Technology with Honours",
        pdf: "syllabus/BGD/IAB10903_DIGITAL_PHOTOGRAPHY.pdf"
    },
    {
        code: "IPB49804",
        name: "FINAL YEAR PROJECT",
        category: "Bachelor of Game Development Technology with Honours",
        pdf: "syllabus/BGD/IPB49804_FINAL_YEAR_PROJECT.pdf"
    },
    {
        code: "IPB49906",
        name: "FINAL YEAR PROJECT",
        category: "Bachelor of Game Development Technology with Honours",
        pdf: "syllabus/BGD/IPB49906_FINAL_YEAR_PROJECT.pdf"
    },
    {
        code: "IVB10204",
        name: "FUNDAMENTAL OF GAME ART",
        category: "Bachelor of Game Development Technology with Honours",
        pdf: "syllabus/BGD/IVB10204_FUNDAMENTAL_OF_GAME_ART.pdf"
    },
    {
        code: "IVB10104",
        name: "FUNDAMENTAL OF GAME DESIGN",
        category: "Bachelor of Game Development Technology with Honours",
        pdf: "syllabus/BGD/IVB10104_Fundamental_Of_Game_Design.pdf"
    },
    {
        code: "IEB10604",
        name: "FUNDAMENTALS OF BUSINESS I",
        category: "Bachelor of Game Development Technology with Honours",
        pdf: "syllabus/BGD/IEB10604_FUNDAMENTALS_OF_BUSINESS_I.pdf"
    },
    {
        code: "IEB21104",
        name: "FUNDAMENTALS OF BUSINESS II",
        category: "Bachelor of Game Development Technology with Honours",
        pdf: "syllabus/BGD/IEB21104_FUNDAMENTALS_OF_BUSINESS_II.pdf"
    },
    {
        code: "IVB40304",
        name: "GAME ART ASSETS PRODUCTION",
        category: "Bachelor of Game Development Technology with Honours",
        pdf: "syllabus/BGD/IVB40304_GAME_ART_ASSETS_PRODUCTION.pdf"
    },
    {
        code: "IVB40504",
        name: "GAME ENGINE STUDIES",
        category: "Bachelor of Game Development Technology with Honours",
        pdf: "syllabus/BGD/IVB40504_GAME_ENGINE_STUDIES.pdf"
    },
    {
        code: "IVB40204",
        name: "GAME MEDIA & GENRE STUDIES",
        category: "Bachelor of Game Development Technology with Honours",
        pdf: "syllabus/BGD/IVB40204_GAME_MEDIA_GENRE_STUDIES.pdf"
    },
    {
        code: "IVB20204",
        name: "GAME PHYSICS",
        category: "Bachelor of Game Development Technology with Honours",
        pdf: "syllabus/BGD/IVB20204_GAME_PHYSICS.pdf"
    },
    {
        code: "IVB20504",
        name: "GAME PROJECT MANAGEMENT",
        category: "Bachelor of Game Development Technology with Honours",
        pdf: "syllabus/BGD/IVB20504_Game_Project_Management.pdf"
    },
    {
        code: "IVB30104",
        name: "GAME TESTING",
        category: "Bachelor of Game Development Technology with Honours",
        pdf: "syllabus/BGD/IVB30104_GAME_TESTING.pdf"
    },
    {
        code: "IVB10704",
        name: "GAME WORLD DESIGN",
        category: "Bachelor of Game Development Technology with Honours",
        pdf: "syllabus/BGD/IVB10704_GAME_WORLD_DESIGN.pdf"
    },
    {
        code: "IEB10404",
        name: "INTERACTIVE DIGITAL MARKETING",
        category: "Bachelor of Game Development Technology with Honours",
        pdf: "syllabus/BGD/IEB10404_INTERACTIVE_DIGITAL_MARKETING.pdf"
    },
    {
        code: "IKB10403",
        name: "IT SECURITY ESSENTIALS",
        category: "Bachelor of Game Development Technology with Honours",
        pdf: "syllabus/BGD/IKB10403_IT_SECURITY_ESSENTIALS.pdf"
    },
    {
        code: "IQB10204",
        name: "MATHEMATICS FOR AI",
        category: "Bachelor of Game Development Technology with Honours",
        pdf: "syllabus/BGD/IQB10204_MATHEMATICS_FOR_AI.pdf"
    },
    {
        code: "IVB30204",
        name: "MIXED REALITY",
        category: "Bachelor of Game Development Technology with Honours",
        pdf: "syllabus/BGD/IVB30204_MIXED_REALITY.pdf"
    },
    {
        code: "IVB40804",
        name: "MOBILE GAME DEVELOPMENT",
        category: "Bachelor of Game Development Technology with Honours",
        pdf: "syllabus/BGD/IVB40804_MOBILE_GAME_DEVELOPMENT.pdf"
    },
    {
        code: "IVB10304",
        name: "PROGRAMMING",
        category: "Bachelor of Game Development Technology with Honours",
        pdf: "syllabus/BGD/IVB10304_PROGRAMMING.pdf"
    },
    {
        code: "IVB10804",
        name: "PROGRAMMING",
        category: "Bachelor of Game Development Technology with Honours",
        pdf: "syllabus/BGD/IVB10804_PROGRAMMING.pdf"
    },
    {
        code: "IVB20304",
        name: "PROGRAMMING",
        category: "Bachelor of Game Development Technology with Honours",
        pdf: "syllabus/BGD/IVB20304_PROGRAMMING.pdf"
    },
    {
        code: "IDB30102",
        name: "RESEARCH METHODOLOGY",
        category: "Bachelor of Game Development Technology with Honours",
        pdf: "syllabus/BGD/IDB30102_RESEARCH_METHODOLOGY.pdf"
    },
    {
        code: "IVB20404",
        name: "SOUND DESIGN FOR GAME",
        category: "Bachelor of Game Development Technology with Honours",
        pdf: "syllabus/BGD/IVB20404_SOUND_DESIGN_FOR_GAME.pdf"
    },
    {
        code: "WBB20103",
        name: "TECHNOPRENEURSHIP",
        category: "Bachelor of Game Development Technology with Honours",
        pdf: "syllabus/BGD/WBB20103_TECHNOPRENEURSHIP.pdf"
    },
    {
        code: "IIB11503",
        name: "C PROGRAMMING",
        category: "Bachelor in Information Technology (Honours) (Internet of Things)",
        pdf: "syllabus/BIOT/IIB11503_C_Programming.pdf"
    },
    {
        code: "IIB43203",
        name: "CLOUD COMPUTING",
        category: "Bachelor in Information Technology (Honours) (Internet of Things)",
        pdf: "syllabus/BIOT/IIB43203_Cloud_Computing.pdf"
    },
    {
        code: "IIB20803",
        name: "COMPUTER ORGANIZATION",
        category: "Bachelor in Information Technology (Honours) (Internet of Things)",
        pdf: "syllabus/BIOT/IIB20803_Computer_Organization.pdf"
    },
    {
        code: "IIB30104",
        name: "DATA ANALYTICS",
        category: "Bachelor in Information Technology (Honours) (Internet of Things)",
        pdf: "syllabus/BIOT/IIB30104_Data_Analytics.pdf"
    },
    {
        code: "IIB32403",
        name: "DATA SCIENCE ESSENTIALS",
        category: "Bachelor in Information Technology (Honours) (Internet of Things)",
        pdf: "syllabus/BIOT/IIB32403_Data_Science_Essentials.pdf"
    },
    {
        code: "IIB40103",
        name: "DATA VISUALIZATION",
        category: "Bachelor in Information Technology (Honours) (Internet of Things)",
        pdf: "syllabus/BIOT/IIB40103_Data_Visualization.pdf"
    },
    {
        code: "IIB20603",
        name: "DATABASE MANAGEMENT SYSTEMS",
        category: "Bachelor in Information Technology (Honours) (Internet of Things)",
        pdf: "syllabus/BIOT/IIB20603_Database_Management_Systems.pdf"
    },
    {
        code: "IIB32303",
        name: "DEVOPS ESSENTIAL",
        category: "Bachelor in Information Technology (Honours) (Internet of Things)",
        pdf: "syllabus/BIOT/IIB32303_Devops_Essential.pdf"
    },
    {
        code: "IGB10403",
        name: "DISCRETE MATHEMATICS FOR IT",
        category: "Bachelor in Information Technology (Honours) (Internet of Things)",
        pdf: "syllabus/BIOT/IGB10403_Discrete_Mathematics_for_IT.pdf"
    },
    {
        code: "IIB48703",
        name: "INTERNET OF THINGS",
        category: "Bachelor in Information Technology (Honours) (Internet of Things)",
        pdf: "syllabus/BIOT/IIB48703_Internet_of_Things.pdf"
    },
    {
        code: "IIB42503",
        name: "INTERNET PROGRAMMING",
        category: "Bachelor in Information Technology (Honours) (Internet of Things)",
        pdf: "syllabus/BIOT/IIB42503_Internet_Programming.pdf"
    },
    {
        code: "IIB10103",
        name: "IOT & SOCIETY",
        category: "Bachelor in Information Technology (Honours) (Internet of Things)",
        pdf: "syllabus/BIOT/IIB10103_IoT_Society.pdf"
    },
    {
        code: "IIB20804",
        name: "IOT APPLICATION SECURITY",
        category: "Bachelor in Information Technology (Honours) (Internet of Things)",
        pdf: "syllabus/BIOT/IIB20804_IoT_Application_Security.pdf"
    },
    {
        code: "IIB22603",
        name: "IOT NETWORK",
        category: "Bachelor in Information Technology (Honours) (Internet of Things)",
        pdf: "syllabus/BIOT/IIB22603_IoT_Network.pdf"
    },
    {
        code: "IIB40403",
        name: "IOT PLATFORM (EMERGING TECHNOLOGY)",
        category: "Bachelor in Information Technology (Honours) (Internet of Things)",
        pdf: "syllabus/BIOT/IIB40403_IoT_Platform_Emerging_Technology.pdf"
    },
    {
        code: "IIB20303",
        name: "IOT PROJECT MANAGEMENT",
        category: "Bachelor in Information Technology (Honours) (Internet of Things)",
        pdf: "syllabus/BIOT/IIB20303_IoT_Project_Management.pdf"
    },
    {
        code: "IIB20203",
        name: "MACHINE LEARNING",
        category: "Bachelor in Information Technology (Honours) (Internet of Things)",
        pdf: "syllabus/BIOT/IIB20203_Machine_Learning.pdf"
    },
    {
        code: "IIB40203",
        name: "MICRO SERVICES ARCHITECTURE",
        category: "Bachelor in Information Technology (Honours) (Internet of Things)",
        pdf: "syllabus/BIOT/IIB40203_Micro_Services_Architecture.pdf"
    },
    {
        code: "IIB26603",
        name: "MOBILE AND UBIQUITOUS COMPUTING",
        category: "Bachelor in Information Technology (Honours) (Internet of Things)",
        pdf: "syllabus/BIOT/IIB26603_Mobile_and_Ubiquitous_Computing.pdf"
    },
    {
        code: "IIB12604",
        name: "NETWORK FUNDAMENTALS",
        category: "Bachelor in Information Technology (Honours) (Internet of Things)",
        pdf: "syllabus/BIOT/IIB12604_Network_Fundamentals.pdf"
    },
    {
        code: "IIB32203",
        name: "NETWORK OPERATING SYSTEM",
        category: "Bachelor in Information Technology (Honours) (Internet of Things)",
        pdf: "syllabus/BIOT/IIB32203_Network_Operating_System.pdf"
    },
    {
        code: "IIB43303",
        name: "NETWORK SERVICES ADMINISTRATION",
        category: "Bachelor in Information Technology (Honours) (Internet of Things)",
        pdf: "syllabus/BIOT/IIB43303_Network_Services_Administration.pdf"
    },
    {
        code: "IIB16003",
        name: "OBJECT-ORIENTED PROGRAMMING",
        category: "Bachelor in Information Technology (Honours) (Internet of Things)",
        pdf: "syllabus/BIOT/IIB16003_Object_Oriented_Programming.pdf"
    },
    {
        code: "IIB22403",
        name: "OPERATING SYSTEM ADMINISTRATION",
        category: "Bachelor in Information Technology (Honours) (Internet of Things)",
        pdf: "syllabus/BIOT/IIB22403_Operating_System_Administration.pdf"
    },
    {
        code: "IGB20303",
        name: "PROBABILITY AND STATISTICS FOR IT",
        category: "Bachelor in Information Technology (Honours) (Internet of Things)",
        pdf: "syllabus/BIOT/IGB20303_Probability_and_Statistics_For_IT.pdf"
    },
    {
        code: "IIB40303",
        name: "PROGRAMMING FOR DATA ANALYTIC",
        category: "Bachelor in Information Technology (Honours) (Internet of Things)",
        pdf: "syllabus/BIOT/IIB40303_Programming_for_Data_Analytic.pdf"
    },
    {
        code: "IIB20604",
        name: "PROJECT SEMESTER",
        category: "Bachelor in Information Technology (Honours) (Internet of Things)",
        pdf: "syllabus/BIOT/IIB20604_Project_Semester.pdf"
    },
    {
        code: "IIB20704",
        name: "PROJECT SEMESTER",
        category: "Bachelor in Information Technology (Honours) (Internet of Things)",
        pdf: "syllabus/BIOT/IIB20704_Project_Semester.pdf"
    },
    {
        code: "IMB21003",
        name: "2D COMPUTER ANIMATION",
        category: "Bachelor of Multimedia Technology (Hons.) in Interactive Multimedia Design",
        pdf: "syllabus/BIMD/IMB21003_2D_Computer_Animation.pdf"
    },
    {
        code: "IMB21103",
        name: "3D COMPUTER ANIMATION",
        category: "Bachelor of Multimedia Technology (Hons.) in Interactive Multimedia Design",
        pdf: "syllabus/BIMD/IMB21103_3D_Computer_Animation.pdf"
    },
    {
        code: "IMB11903",
        name: "CREATIVE ADVERTISING",
        category: "Bachelor of Multimedia Technology (Hons.) in Interactive Multimedia Design",
        pdf: "syllabus/BIMD/IMB11903_Creative_Advertising.pdf"
    },
    {
        code: "IMB20403",
        name: "DIGITAL AUDIO AND VIDEO PRODUCTION",
        category: "Bachelor of Multimedia Technology (Hons.) in Interactive Multimedia Design",
        pdf: "syllabus/BIMD/IMB20403_Digital_Audio_and_Video_Production.pdf"
    },
    {
        code: "IMB12003",
        name: "DIGITAL GRAPHIC DESIGN",
        category: "Bachelor of Multimedia Technology (Hons.) in Interactive Multimedia Design",
        pdf: "syllabus/BIMD/IMB12003_Digital_Graphic_Design.pdf"
    },
    {
        code: "IAB10903",
        name: "DIGITAL PHOTOGRAPHY",
        category: "Bachelor of Multimedia Technology (Hons.) in Interactive Multimedia Design",
        pdf: "syllabus/BIMD/IAB10903_Digital_Photography.pdf"
    },
    {
        code: "IAB40103",
        name: "DIGITAL VISUAL EFFECTS",
        category: "Bachelor of Multimedia Technology (Hons.) in Interactive Multimedia Design",
        pdf: "syllabus/BIMD/IAB40103_Digital_Visual_Effects.pdf"
    },
    {
        code: "IMB33004",
        name: "GAME DESIGN",
        category: "Bachelor of Multimedia Technology (Hons.) in Interactive Multimedia Design",
        pdf: "syllabus/BIMD/IMB33004_Game_Design.pdf"
    },
    {
        code: "IMB11703",
        name: "INTRODUCTION TO MULTIMEDIA",
        category: "Bachelor of Multimedia Technology (Hons.) in Interactive Multimedia Design",
        pdf: "syllabus/BIMD/IMB11703_Introduction_to_Multimedia.pdf"
    },
    {
        code: "IMB33104",
        name: "MIXED REALITY DESIGN",
        category: "Bachelor of Multimedia Technology (Hons.) in Interactive Multimedia Design",
        pdf: "syllabus/BIMD/IMB33104_Mixed_Reality_Design.pdf"
    },
    {
        code: "IMB20503",
        name: "MULTIMEDIA INSTRUCTIONAL DESIGN",
        category: "Bachelor of Multimedia Technology (Hons.) in Interactive Multimedia Design",
        pdf: "syllabus/BIMD/IMB20503_Multimedia_Instructional_Design.pdf"
    },
    {
        code: "ISB10103",
        name: "PRINCIPLES OF COMPUTER PROGRAMMING",
        category: "Bachelor of Multimedia Technology (Hons.) in Interactive Multimedia Design",
        pdf: "syllabus/BIMD/ISB10103_Principles_of_Computer_Programming.pdf"
    },
    {
        code: "IMB11803",
        name: "VISUAL COMMUNICATION",
        category: "Bachelor of Multimedia Technology (Hons.) in Interactive Multimedia Design",
        pdf: "syllabus/BIMD/IMB11803_Visual_Communication.pdf"
    },
    {
        code: "IMB20803",
        name: "WEB BASED AUTHORING",
        category: "Bachelor of Multimedia Technology (Hons.) in Interactive Multimedia Design",
        pdf: "syllabus/BIMD/IMB20803_Web_Based_Authoring.pdf"
    },
    {
        code: "INB35605",
        name: "ADVANCED ROUTING",
        category: "Bachelor of Computer Engineering Technology (Networking Systems) with Honours",
        pdf: "syllabus/BNS/INB35605_Advanced_Routing.pdf"
    },
    {
        code: "IBB30104",
        name: "DIGITAL PRINCIPLES",
        category: "Bachelor of Computer Engineering Technology (Networking Systems) with Honours",
        pdf: "syllabus/BNS/IBB30104_Digital_Principles.pdf"
    },
    {
        code: "IBB22703",
        name: "EMBEDDED SYSTEM",
        category: "Bachelor of Computer Engineering Technology (Networking Systems) with Honours",
        pdf: "syllabus/BNS/IBB22703_Embedded_System.pdf"
    },
    {
        code: "IIB48703",
        name: "INTERNET OF THINGS",
        category: "Bachelor of Computer Engineering Technology (Networking Systems) with Honours",
        pdf: "syllabus/BNS/IIB48703_Internet_of_Things.pdf"
    },
    {
        code: "INB23804",
        name: "NETWORK ROUTING AND SWITCHING",
        category: "Bachelor of Computer Engineering Technology (Networking Systems) with Honours",
        pdf: "syllabus/BNS/INB23804_Network_Routing_and_Switching.pdf"
    },
    {
        code: "INB23304",
        name: "NETWORK SECURITY",
        category: "Bachelor of Computer Engineering Technology (Networking Systems) with Honours",
        pdf: "syllabus/BNS/INB23304_Network_Security.pdf"
    },
    {
        code: "ISB46703",
        name: "PRINCIPLES OF ARTIFICIAL INTELLIGENCE",
        category: "Bachelor of Computer Engineering Technology (Networking Systems) with Honours",
        pdf: "syllabus/BNS/ISB46703_Principles_of_Artificial_Intelligence.pdf"
    },
    {
        code: "INB48603",
        name: "SELECTED TOPICS IN COMMUNICATION SYSTEMS",
        category: "Bachelor of Computer Engineering Technology (Networking Systems) with Honours",
        pdf: "syllabus/BNS/INB48603_Selected_Topics_in_Communication_Systems.pdf"
    },
    {
        code: "IEB21703",
        name: "COMPUTER NETWORK - A BUSINESS USER'S APPROACH",
        category: "Bachelor of Software Engineering with Honours",
        pdf: "syllabus/BSE/IEB21703_Computer_Network_A_Business_User_s_Approach.pdf"
    },
    {
        code: "ISB16204",
        name: "COMPUTER ORGANIZATION AND OPERATING SYSTEMS",
        category: "Bachelor of Software Engineering with Honours",
        pdf: "syllabus/BSE/ISB16204_Computer_Organization_and_Operating_Systems.pdf"
    },
    {
        code: "ISB30503",
        name: "DATA STRUCTURES AND ALGORITHMS",
        category: "Bachelor of Software Engineering with Honours",
        pdf: "syllabus/BSE/ISB30503_Data_Structures_and_Algorithms.pdf"
    },
    {
        code: "ISB36403",
        name: "INTERACTION DESIGN",
        category: "Bachelor of Software Engineering with Honours",
        pdf: "syllabus/BSE/ISB36403_Interaction_Design.pdf"
    },
    {
        code: "ISB42503",
        name: "INTERNET PROGRAMMING",
        category: "Bachelor of Software Engineering with Honours",
        pdf: "syllabus/BSE/ISB42503_Internet_Programming.pdf"
    },
    {
        code: "ISB16103",
        name: "INTRODUCTION TO SOFTWARE ENGINEERING",
        category: "Bachelor of Software Engineering with Honours",
        pdf: "syllabus/BSE/ISB16103_Introduction_to_Software_Engineering.pdf"
    },
    {
        code: "ISB26603",
        name: "MOBILE AND UBIQUITOUS COMPUTING",
        category: "Bachelor of Software Engineering with Honours",
        pdf: "syllabus/BSE/ISB26603_Mobile_and_Ubiquitous_Computing.pdf"
    },
    {
        code: "ISB16003",
        name: "OBJECT-ORIENTED PROGRAMMING",
        category: "Bachelor of Software Engineering with Honours",
        pdf: "syllabus/BSE/ISB16003_Object_Oriented_Programming.pdf"
    },
    {
        code: "ISB46703",
        name: "PRINCIPLES OF ARTIFICIAL INTELLIGENCE",
        category: "Bachelor of Software Engineering with Honours",
        pdf: "syllabus/BSE/ISB46703_Principles_of_Artificial_Intelligence.pdf"
    },
    {
        code: "ISB10103",
        name: "PRINCIPLES OF COMPUTER PROGRAMMING",
        category: "Bachelor of Software Engineering with Honours",
        pdf: "syllabus/BSE/ISB10103_Principles_Of_Computer_Programming.pdf"
    },
    {
        code: "ISB37503",
        name: "REAL TIME AND EMBEDDED SYSTEMS",
        category: "Bachelor of Software Engineering with Honours",
        pdf: "syllabus/BSE/ISB37503_Real_Time_and_Embedded_Systems.pdf"
    },
    {
        code: "ISB37804",
        name: "REUSE AND COMPONENT-BASED DEVELOPMENT",
        category: "Bachelor of Software Engineering with Honours",
        pdf: "syllabus/BSE/ISB37804_Reuse_and_Component_Based_Development.pdf"
    },
    {
        code: "ISB26504",
        name: "SOFTWARE DESIGN AND INTEGRATION",
        category: "Bachelor of Software Engineering with Honours",
        pdf: "syllabus/BSE/ISB26504_Software_Design_and_Integration.pdf"
    },
    {
        code: "ISB37904",
        name: "SOFTWARE QUALITY AND CONFIGURATION MANAGEMENT",
        category: "Bachelor of Software Engineering with Honours",
        pdf: "syllabus/BSE/ISB37904_Software_Quality_and_Configuration_Management.pdf"
    },
    {
        code: "ISB26404",
        name: "SOFTWARE REQUIREMENTS ENGINEERING",
        category: "Bachelor of Software Engineering with Honours",
        pdf: "syllabus/BSE/ISB26404_Software_Requirements_Engineering.pdf"
    },
    {
        code: "ISB38104",
        name: "SOFTWARE TESTING",
        category: "Bachelor of Software Engineering with Honours",
        pdf: "syllabus/BSE/ISB38104_Software_Testing.pdf"
    },
    {
        code: "ISB46103",
        name: "WEB APPLICATION FRAMEWORK",
        category: "Bachelor of Software Engineering with Honours",
        pdf: "syllabus/BSE/ISB46103_Web_Application_Framework.pdf"
    },
    {
        code: "IKB42503",
        name: "2 CYBER FORENSICS",
        category: "Bachelor of Cybersecurity Technology with Honours",
        pdf: "syllabus/BCS/IKB42503_2_Cyber_Forensics.pdf"
    },
    {
        code: "IKB31603",
        name: "2 ETHICAL HACKING",
        category: "Bachelor of Cybersecurity Technology with Honours",
        pdf: "syllabus/BCS/IKB31603_2_Ethical_Hacking.pdf"
    },
    {
        code: "IKB31703",
        name: "2 ETHICS AND PROFESSIONALISM IN COMPUTING",
        category: "Bachelor of Cybersecurity Technology with Honours",
        pdf: "syllabus/BCS/IKB31703_2_Ethics_and_Professionalism_in_Computing.pdf"
    },
    {
        code: "IKB42803",
        name: "2 INCIDENT RESPONSE MANAGEMENT",
        category: "Bachelor of Cybersecurity Technology with Honours",
        pdf: "syllabus/BCS/IKB42803_2_Incident_Response_Management.pdf"
    },
    {
        code: "IKB42403",
        name: "2 INFORMATION SECURITY COMPLIANCE",
        category: "Bachelor of Cybersecurity Technology with Honours",
        pdf: "syllabus/BCS/IKB42403_2_Information_Security_Compliance.pdf"
    },
    {
        code: "IIB20804",
        name: "2 IOT APPLICATION SECURITY",
        category: "Bachelor of Cybersecurity Technology with Honours",
        pdf: "syllabus/BCS/IIB20804_2_IOT_Application_Security.pdf"
    },
    {
        code: "IDB30303",
        name: "2 IT PROJECT MANAGEMENT",
        category: "Bachelor of Cybersecurity Technology with Honours",
        pdf: "syllabus/BCS/IDB30303_2_IT_Project_Management.pdf"
    },
    {
        code: "IDB40303",
        name: "ADVANCED COMPUTER SCIENCE",
        category: "Bachelor of Cybersecurity Technology with Honours",
        pdf: "syllabus/BCS/IDB40303_Advanced_Computer_Science.pdf"
    },
    {
        code: "IDB40403",
        name: "ALGORITHM COMPLEXITY ANALYSIS",
        category: "Bachelor of Cybersecurity Technology with Honours",
        pdf: "syllabus/BCS/IDB40403_Algorithm_Complexity_Analysis.pdf"
    },
    {
        code: "IKB31103",
        name: "BUSINESS CONTINUITY PLANNING",
        category: "Bachelor of Cybersecurity Technology with Honours",
        pdf: "syllabus/BCS/IKB31103_Business_Continuity_Planning.pdf"
    },
    {
        code: "IKB42603",
        name: "CLOUD COMPUTING SECURITY ESSENTIALS",
        category: "Bachelor of Cybersecurity Technology with Honours",
        pdf: "syllabus/BCS/IKB42603_Cloud_Computing_Security_Essentials.pdf"
    },
    {
        code: "IKB10504",
        name: "COMPUTER NETWORK TECHNOLOGY AND SERVICES",
        category: "Bachelor of Cybersecurity Technology with Honours",
        pdf: "syllabus/BCS/IKB10504_Computer_Network_Technology_and_Services.pdf"
    },
    {
        code: "IKB20803",
        name: "COMPUTER ORGANIZATION",
        category: "Bachelor of Cybersecurity Technology with Honours",
        pdf: "syllabus/BCS/IKB20803_Computer_Organization.pdf"
    },
    {
        code: "IKB21303",
        name: "CRYPTOGRAPHY AND STEGANOGRAPHY",
        category: "Bachelor of Cybersecurity Technology with Honours",
        pdf: "syllabus/BCS/IKB21303_Cryptography_and_Steganography.pdf"
    },
    {
        code: "IKB31803",
        name: "CYBER THREAT INTELLIGENCE",
        category: "Bachelor of Cybersecurity Technology with Honours",
        pdf: "syllabus/BCS/IKB31803_Cyber_Threat_Intelligence.pdf"
    },
    {
        code: "IEB20603",
        name: "DATABASE MANAGEMENT SYSTEMS",
        category: "Bachelor of Cybersecurity Technology with Honours",
        pdf: "syllabus/BCS/IEB20603_Database_Management_Systems.pdf"
    },
    {
        code: "IKB42703",
        name: "EMERGING TREND IN CYBERSECURITY",
        category: "Bachelor of Cybersecurity Technology with Honours",
        pdf: "syllabus/BCS/IKB42703_Emerging_Trend_in_Cybersecurity.pdf"
    },
    {
        code: "IDB40503",
        name: "INNOVATION TECHNOLOGY AND ENTREPRENEURSHIP",
        category: "Bachelor of Cybersecurity Technology with Honours",
        pdf: "syllabus/BCS/IDB40503_Innovation_Technology_and_Entrepreneurship.pdf"
    },
    {
        code: "IKB10403",
        name: "IT SECURITY ESSENTIALS",
        category: "Bachelor of Cybersecurity Technology with Honours",
        pdf: "syllabus/BCS/IKB10403_IT_Security_Essentials.pdf"
    },
    {
        code: "ISB16003",
        name: "OBJECT-ORIENTED PROGRAMMING",
        category: "Bachelor of Cybersecurity Technology with Honours",
        pdf: "syllabus/BCS/ISB16003_Object_Oriented_Programming.pdf"
    },
    {
        code: "IKB21103",
        name: "OPERATING SYSTEM SECURITY",
        category: "Bachelor of Cybersecurity Technology with Honours",
        pdf: "syllabus/BCS/IKB21103_Operating_System_Security.pdf"
    },
    {
        code: "ISB10103",
        name: "PRINCIPLES OF COMPUTER PROGRAMMING",
        category: "Bachelor of Cybersecurity Technology with Honours",
        pdf: "syllabus/BCS/ISB10103_Principles_of_Computer_Programming.pdf"
    },
    {
        code: "IKB10603",
        name: "SECURE SOFTWARE DESIGN",
        category: "Bachelor of Cybersecurity Technology with Honours",
        pdf: "syllabus/BCS/IKB10603_Secure_Software_Design.pdf"
    },
    {
        code: "IKB21503",
        name: "SECURE SOFTWARE DEVELOPMENT",
        category: "Bachelor of Cybersecurity Technology with Honours",
        pdf: "syllabus/BCS/IKB21503_Secure_Software_Development.pdf"
    },
    {
        code: "IKB21403",
        name: "VULNERABILITY ANALYSIS",
        category: "Bachelor of Cybersecurity Technology with Honours",
        pdf: "syllabus/BCS/IKB21403_Vulnerability_Analysis.pdf"
    },
    {
        code: "IAB40903",
        name: "DIGITAL IMAGE EDITING",
        category: "Bachelor of Multimedia Technology (Hons.) in Computer Animation",
        pdf: "syllabus/BCA/IAB40903_Digital_Image_Editing.pdf"
    },
    {
        code: "IAB41003",
        name: "DIGITAL POST PRODUCTION",
        category: "Bachelor of Multimedia Technology (Hons.) in Computer Animation",
        pdf: "syllabus/BCA/IAB41003_Digital_Post_Production.pdf"
    },
    {
        code: "IAB30303",
        name: "FILM PRINCIPLES AND COMMUNICATIONS",
        category: "Bachelor of Multimedia Technology (Hons.) in Computer Animation",
        pdf: "syllabus/BCA/IAB30303_Film_Principles_and_Communications.pdf"
    },
    {
        code: "IAB40803",
        name: "PORTFOLIO DESIGN AND MANAGEMENT",
        category: "Bachelor of Multimedia Technology (Hons.) in Computer Animation",
        pdf: "syllabus/BCA/IAB40803_Portfolio_Design_and_Management.pdf"
    },
    {
        code: "IQB20603",
        name: "AI AND ITS APPLICATION",
        category: "Bachelor of Artificial Intelligence Technology with Honours",
        pdf: "syllabus/BAIT/IQB20603_AI_AND_ITS_APPLICATION.pdf"
    },
    {
        code: "IQB20503",
        name: "AI AND SOCIETAL IMPACT",
        category: "Bachelor of Artificial Intelligence Technology with Honours",
        pdf: "syllabus/BAIT/IQB20503_AI_AND_SOCIETAL_IMPACT.pdf"
    },
    {
        code: "IQB20104",
        name: "AI ENGINEERING",
        category: "Bachelor of Artificial Intelligence Technology with Honours",
        pdf: "syllabus/BAIT/IQB20104_AI_ENGINEERING.pdf"
    },
    {
        code: "IQB20703",
        name: "AI IN METAVERSE",
        category: "Bachelor of Artificial Intelligence Technology with Honours",
        pdf: "syllabus/BAIT/IQB20703_AI_IN_METAVERSE.pdf"
    },
    {
        code: "IQB10104",
        name: "AI PROGRAMMING",
        category: "Bachelor of Artificial Intelligence Technology with Honours",
        pdf: "syllabus/BAIT/IQB10104_AI_PROGRAMMING.pdf"
    },
    {
        code: "IQB20204",
        name: "COMPUTATIONAL INTELLIGENCE",
        category: "Bachelor of Artificial Intelligence Technology with Honours",
        pdf: "syllabus/BAIT/IQB20204_COMPUTATIONAL_INTELLIGENCE.pdf"
    },
    {
        code: "IEB21703",
        name: "COMPUTER NETWORK - A BUSINESS USER'S APPROACH",
        category: "Bachelor of Artificial Intelligence Technology with Honours",
        pdf: "syllabus/BAIT/IEB21703_COMPUTER_NETWORK_A_BUSINESS_USER_S_APPROACH.pdf"
    },
    {
        code: "ISB16204",
        name: "COMPUTER ORGANIZATION AND OPERATING SYSTEMS",
        category: "Bachelor of Artificial Intelligence Technology with Honours",
        pdf: "syllabus/BAIT/ISB16204_COMPUTER_ORGANIZATION_AND_OPERATING_SYSTEMS.pdf"
    },
    {
        code: "ISB47103",
        name: "COMPUTER VISION",
        category: "Bachelor of Artificial Intelligence Technology with Honours",
        pdf: "syllabus/BAIT/ISB47103_COMPUTER_VISION.pdf"
    },
    {
        code: "IKB31803",
        name: "CYBER THREAT INTELLIGENCE",
        category: "Bachelor of Artificial Intelligence Technology with Honours",
        pdf: "syllabus/BAIT/IKB31803_CYBER_THREAT_INTELLIGENCE.pdf"
    },
    {
        code: "IQB10304",
        name: "DATA MANAGEMENT",
        category: "Bachelor of Artificial Intelligence Technology with Honours",
        pdf: "syllabus/BAIT/IQB10304_DATA_MANAGEMENT.pdf"
    },
    {
        code: "IQB10404",
        name: "DATA MINING AND INFORMATION RETRIEVAL",
        category: "Bachelor of Artificial Intelligence Technology with Honours",
        pdf: "syllabus/BAIT/IQB10404_DATA_MINING_AND_INFORMATION_RETRIEVAL.pdf"
    },
    {
        code: "IBB32403",
        name: "DATA SCIENCE ESSENTIAL",
        category: "Bachelor of Artificial Intelligence Technology with Honours",
        pdf: "syllabus/BAIT/IBB32403_DATA_SCIENCE_ESSENTIAL.pdf"
    },
    {
        code: "ISB30503",
        name: "DATA STRUCTURES AND ALGORITHMS",
        category: "Bachelor of Artificial Intelligence Technology with Honours",
        pdf: "syllabus/BAIT/ISB30503_DATA_STRUCTURES_AND_ALGORITHMS.pdf"
    },
    {
        code: "IQB20304",
        name: "DEEP LEARNING",
        category: "Bachelor of Artificial Intelligence Technology with Honours",
        pdf: "syllabus/BAIT/IQB20304_DEEP_LEARNING.pdf"
    },
    {
        code: "IQB21103",
        name: "EMERGING TRENDS IN AI",
        category: "Bachelor of Artificial Intelligence Technology with Honours",
        pdf: "syllabus/BAIT/IQB21103_EMERGING_TRENDS_IN_AI.pdf"
    },
    {
        code: "IQB30104",
        name: "GENERATIVE AI",
        category: "Bachelor of Artificial Intelligence Technology with Honours",
        pdf: "syllabus/BAIT/IQB30104_GENERATIVE_AI.pdf"
    },
    {
        code: "IQB20803",
        name: "INTELLIGENT DIGITAL TWIN",
        category: "Bachelor of Artificial Intelligence Technology with Honours",
        pdf: "syllabus/BAIT/IQB20803_INTELLIGENT_DIGITAL_TWIN.pdf"
    },
    {
        code: "IQB20903",
        name: "INTELLIGENT ROBOTICS",
        category: "Bachelor of Artificial Intelligence Technology with Honours",
        pdf: "syllabus/BAIT/IQB20903_INTELLIGENT_ROBOTICS.pdf"
    },
    {
        code: "ISB47003",
        name: "MACHINE LEARNING",
        category: "Bachelor of Artificial Intelligence Technology with Honours",
        pdf: "syllabus/BAIT/ISB47003_MACHINE_LEARNING.pdf"
    },
    {
        code: "IQB20404",
        name: "NATURAL LANGUAGE PROCESSING",
        category: "Bachelor of Artificial Intelligence Technology with Honours",
        pdf: "syllabus/BAIT/IQB20404_NATURAL_LANGUAGE_PROCESSING.pdf"
    },
    {
        code: "ISB46703",
        name: "PRINCIPLES OF ARTIFICIAL INTELLIGENCE",
        category: "Bachelor of Artificial Intelligence Technology with Honours",
        pdf: "syllabus/BAIT/ISB46703_PRINCIPLES_OF_ARTIFICIAL_INTELLIGENCE.pdf"
    },
    {
        code: "IGB20303",
        name: "PROBABILITY AND STATISTICS FOR IT",
        category: "Bachelor of Artificial Intelligence Technology with Honours",
        pdf: "syllabus/BAIT/IGB20303_Probability_and_Statistics_for_IT.pdf"
    },
    {
        code: "IQB21003",
        name: "PROMPT ENGINEERING",
        category: "Bachelor of Artificial Intelligence Technology with Honours",
        pdf: "syllabus/BAIT/IQB21003_PROMPT_ENGINEERING.pdf"
    }
];


courses.forEach(course => {
    course.name = course.name.replace(/^\d+\s+(?=[A-Za-z])/, "").trim().toUpperCase();
});

courses.sort((a, b) =>
    a.name.localeCompare(b.name, undefined, { sensitivity: "base" })
); 
 
 
const courseList = document.getElementById("courseList"); 
const courseCount = document.getElementById("courseCount"); 
 
const searchInput = document.getElementById("searchInput"); 
const searchButton = document.getElementById("searchButton"); 
 
const searchMessage = document.getElementById("searchMessage");
const showAllCoursesButton = document.getElementById("showAllCoursesButton"); 
 
 
 
function displayCourses(courseArray) { 
 
    courseList.innerHTML = ""; 
 
    courseCount.textContent = courseArray.length; 
 
 
    if (courseArray.length === 0) { 
 
        courseList.innerHTML = ` 
            <div class="no-results"> 
 
                <h3>No courses found</h3> 
 
                <p> 
                    Try searching using a different course 
                    name or course code. 
                </p> 
 
            </div> 
        `; 
 
        return; 
    } 
 
 
    courseArray.forEach(course => { 
 
        const courseCard = document.createElement("div"); 
 
        courseCard.className = "course-card"; 
 
 
        courseCard.innerHTML = ` 
 
            <div class="course-information"> 
 
                <span class="course-code"> 
                    ${course.code} 
                </span> 
 
                <h3 class="course-name"> 
                    ${course.name.toUpperCase()} 
                </h3> 
 
                <p class="course-category"> 
                    ${course.category} 
                </p> 
 
            </div> 
 
 
            <div class="course-actions"> 
 
                <a 
                    href="${course.pdf}" 
                    class="view-syllabus-button" 
                    target="_blank" 
                    rel="noopener noreferrer"
                > 
                    View Syllabus 
                </a> 
 
                <a 
                    href="${course.pdf}" 
                    class="download-syllabus-button" 
                    download
                > 
                    Download PDF 
                </a> 
 
            </div> 
 
        `; 
 
 
        courseList.appendChild(courseCard); 
 
    }); 
 
} 


const categoryCards = document.querySelectorAll(".category-card");

categoryCards.forEach(card => {

    card.addEventListener("click", function () {

        const categoryName =
            this.querySelector("h3").textContent.trim();

        const filteredCourses = courses.filter(course =>
            course.category === categoryName
        );

        searchInput.value = "";

        searchMessage.textContent =
            `Showing courses in "${categoryName}"`;

        displayCourses(filteredCourses);

        document.getElementById("courses").scrollIntoView({
            behavior: "smooth"
        });

    });

});


const allCoursesLink = document.getElementById("allCoursesLink");

function showAllCourses() {
    searchInput.value = "";
    searchMessage.textContent = "";
    displayCourses(courses);
}

allCoursesLink.addEventListener("click", showAllCourses);

// Return to the complete A-Z directory after choosing a programme or searching.
if (showAllCoursesButton) {
    showAllCoursesButton.addEventListener("click", function () {
        showAllCourses();
        document.getElementById("courses").scrollIntoView({
            behavior: "smooth"
        });
    });
}


 
function performSearch(shouldScroll = false) { 
 
    const searchTerm = searchInput.value 
        .toLowerCase() 
        .trim(); 
 
 
    if (searchTerm === "") { 
 
        searchMessage.textContent = ""; 
 
        displayCourses(courses); 
 
        return; 
    } 
 
 
    const filteredCourses = courses.filter(course => { 
 
        return ( 
            course.code.toLowerCase().includes(searchTerm) || 
            course.name.toLowerCase().includes(searchTerm) 
        ); 
 
    }); 
 
 
    searchMessage.textContent = 
        `Search results for "${searchInput.value}"`; 
 
 
    displayCourses(filteredCourses); 
 
 
    if (shouldScroll) {
 
        document.getElementById("courses").scrollIntoView({
            behavior: "smooth"
        });
 
    }
 
} 
 

 
searchButton.addEventListener( 
    "click", 
    function() {
        performSearch(true);
    }
); 
 

 
searchInput.addEventListener( 
    "input", 
    function() {
        performSearch(false);
    }
); 
 
 
searchInput.addEventListener( 
    "keydown", 
    function(event) { 
 
        if (event.key === "Enter") { 
 
            event.preventDefault();
            performSearch(true); 
 
        } 
 
    } 
); 
 
 
   
displayCourses(courses);


const navLinks = document.querySelectorAll(".nav-link");

const homeSection = document.getElementById("home");
const categoriesSection = document.getElementById("categories");
const coursesSection = document.getElementById("courses");


function updateActiveNavigation() {

    const scrollPosition = window.scrollY + 180;


    if (scrollPosition >= coursesSection.offsetTop) {

        navLinks.forEach(link =>
            link.classList.remove("active")
        );

        document
            .querySelector('.nav-link[href="#courses"]')
            .classList.add("active");

    }

    else if (scrollPosition >= categoriesSection.offsetTop) {

        navLinks.forEach(link =>
            link.classList.remove("active")
        );

        document
            .querySelector('.nav-link[href="#categories"]')
            .classList.add("active");

    }

    else {

        navLinks.forEach(link =>
            link.classList.remove("active")
        );

        document
            .querySelector('.nav-link[href="#home"]')
            .classList.add("active");

    }

}


window.addEventListener(
    "scroll",
    updateActiveNavigation
);


updateActiveNavigation();


const backToTop = document.getElementById("backToTop");


window.addEventListener("scroll", function () {

    if (window.scrollY > 500) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});


backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});