Ek survey map par `n` seedhi deewarein hain. Har deewar theek **east-west ya north-south** chalti hai, `(x1, y1)` se `(x2, y2)` tak. Ek hi disha wali do deewarein kabhi koi point share nahi karti. East-west aur north-south deewar ek dusre ko cross kar sakti hain, ek sire par chhoo sakti hain, ya corner par mil sakti hain.

**Band plot** zameen ka wo tukda hai jo deewaron se poori tarah ghira hai: wahan se bina deewar paar kiye door nahi ja sakte. Plot ke andar ghusi hui deewar use do hisson me nahi baantti. Plot ke andar, uski sides ko chhue bina, khadi deewarein apne chhote plots banati hain, aur unke aas-paas ki zameen ek hi plot rehti hai.

**Band plots ki ginti batao.**

Function `closedPlots(x1, y1, x2, y2)` likho (Python aur C me: `closed_plots`) jo ye ginti lautaye.
