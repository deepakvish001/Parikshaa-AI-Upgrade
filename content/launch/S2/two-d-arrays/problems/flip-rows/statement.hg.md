Ananya Jaipur me apni maa ki block-print dukaan par madad karti hai. Har design ek grid hai jisme `n` rows aur `m` columns hain, aur har cell me ek **rang ka number** hai.

Dupatta dono siron se chhapta hai, isliye Ananya ko **usi asli design** ke do naye roop chahiye:

1. **Ulta (upside down)**: rows ulte kram me. Design ki aakhri row sabse pehle aati hai aur pehli row sabse aakhir me. Har row ke andar rang usi kram me rehte hain.
2. **Left se right mirror**: har row right se left padhi jaaye. Rows apni jagah par rehti hain.

**Design ko ulta print karo, aur phir asli design ko left se right mirror karke print karo.**

Do functions likho:

- `flipUpsideDown(g)` ek naya grid lautata hai jisme `g` ki rows aakhri se pehli tak hon;
- `mirrorLeftRight(g)` ek naya grid lautata hai jisme `g` ki har row ulti ho.

Dono functions asli design `g` lete hain, aur koi bhi use na badle. Inke aas-paas ka program input padhta hai aur pehle `flipUpsideDown` ka grid, phir `mirrorLeftRight` ka grid print karta hai.

1 row wala design ulta karne par waisa hi dikhta hai, aur 1 column wala design mirror me waisa hi. Phir bhi unhe print karo.
