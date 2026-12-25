Ek architect ke kamre ke farsh me `n` rows aur `m` columns ke unit khane hain. Uske paas jitne chahe utne takhte hain, sab ek hi size ke: `1 × k`.

Ek takhta theek `k` khane seedhi line me dhakta hai, ya to **leta** (ek row me saath saath) ya **khada** (ek column me ek ke neeche ek). Takhte ek doosre par nahi chadh sakte, kamre se bahar nahi nikal sakte, aur kaate nahi ja sakte.

**Takhte aise bichhao ki kam se kam khane khali rahein, aur farsh ka naksha banao.** Koi bhi sabse achha farsh chalega.

Nakshe me lete takhte ke neeche wala khana `-`, khade takhte wala `|`, aur khali khana `.` hai. Naksha sahi hai jab row me `-` ki har lagataar line ki lambai `k` se bhaag ho, aur column me `|` ki har lagataar line ki bhi.

Function `layPlanks(n, m, k)` likho (Python aur C me: `lay_planks`) jo nakshe ki `n` rows lautaye. Java me array `g` bharo, jo dots se shuru hota hai. C me inhe `grid` me likho, row ke baad row, kul `n·m` characters.
