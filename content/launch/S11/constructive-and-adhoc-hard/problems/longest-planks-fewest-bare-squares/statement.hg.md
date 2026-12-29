`n × m` farsh par `1 × k` takhte aise bichhao ki kam se kam khane khali rahein, aur naksha banao.

- Takhte jitne chahe utne hain.
- Takhta theek `k` khane seedhi line me dhakta hai, **leta** (ek row me) ya **khada** (ek column me).
- Takhte overlap nahi karte, bahar nahi jaate, kaate nahi jaate.

Lete takhte ka khana `-`, khade ka `|`, khali `.`. Naksha sahi hai jab row me `-` aur column me `|` ki har lagataar line ki lambai `k` se bhaag ho. Koi bhi sabse achha farsh chalega.

Function `layPlanks(n, m, k)` likho (Python aur C me: `lay_planks`). **`n` rows return karo.** Java me array `g` bharo, jo dots se shuru hota hai. C me inhe `grid` me likho, row ke baad row, kul `n·m` characters.
