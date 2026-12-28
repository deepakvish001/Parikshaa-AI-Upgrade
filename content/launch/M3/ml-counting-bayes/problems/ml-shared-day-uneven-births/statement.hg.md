Ek district hospital ne `d` dinon mein se har din ke janm gine hain. Saare din ek jaise nahi hain: monsoon ke baad kuch din bahut zyada busy hote hain. District ka bachcha din $j$ par is chance se paida hota hai:

$$p_j = \frac{\text{births}_j}{\text{births}_1 + \dots + \text{births}_d}$$

Ab district ke `s` bachche ek class mein baithe hain. Unke janm ke din ek doosre se independent hain, har ek ke liye upar wale chance. Iska chance kya hai ki unmein se **kam se kam do** ka din ek ho?

**`shared_day(births, sizes)` likho.** `births` length `d` ka 1-D whole number array hai; kuch entries 0 ho sakti hain, par saari nahi. `sizes` class sizes ka 1-D whole number array hai, kisi bhi order mein, shayad repeats ke saath. `sizes` jitna lamba float array return karo: har size `s` ke liye, `s` bachchon ki class mein saajha din hone ka chance.

Ek bachche ki class ka chance 0 hai. Agar `s` un dinon ki ginti se bada hai jinme koi janm hua, to chance 1 hai. Hospital yahi function din se bahut chhote slots ke saath aur class se bahut bade groups ke liye bhi chalata hai: 40,000 slots aur 3,000 bachchon par bhi ise tez chalna chahiye. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
