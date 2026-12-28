Ek cab app apna chat helper badalna chahta hai. Purane aur naye version ne **wahi** `q` sawaal hal kiye. `old[j]` aur `new[j]` 1 hain agar sawaal `j` ka jawab sahi tha, warna 0.

Sawaalon par tags hain, jaise "refund", "night ride" ya "Hindi". Har tag ek **slice** hai: `tags[i, j]` 1 hai agar sawaal `j` slice `i` mein hai. Ek sawaal kai slices mein ho sakta hai, ya kisi mein nahi.

Sawaal **broke** hua agar purana version sahi tha aur naya galat hai. Wo **fixed** hua agar ulta hai. Baaki saare sawaal badlaav ke baare mein kuch nahi bolte.

**Nuksaan ka saboot.** Jis slice mein `b` broken aur `f` fixed sawaal hain, usmein luck se itna nuksaan hone ka chance hai

$$p = P(X \ge b), \quad X = \text{heads in } b + f \text{ throws of a fair coin}$$

`b + f` = 0 par ye $p = 1$ deta hai.

**Bahut saari slices.** Slices bahut hon to kuch sirf luck se kharaab dikhti hain, isliye har $p$ ko badhaya jaata hai. Saari `s` slices ko badhte $p$ ke order mein rakho. Pehli ko `s` se multiply karo, doosri ko `s - 1` se, aise hi aage, aakhri ko 1 se. Badhi hui value kabhi 1 se upar nahi hoti, aur order mein pehle aayi kisi slice ki badhi hui value se kabhi neeche nahi hoti. Slice **blocked** hai jab uski badhi hui value zyada se zyada `alpha` ho.

**Faayde ka saboot.** Saare `q` sawaalon par, har ek ek baar gina hua, $g$ wo chance hai ki usi coin se kam se kam utne **fixed** sawaal aayen jitne dikhe.

**Faisla.** `stop` agar koi bhi slice blocked hai. Warna `ship` agar $g \le$ `alpha`. Warna `wait`: aur sawaal chahiye.

**`release_gate(old, new, tags, alpha)` likho.** `tags` ki shape `(s, q)` hai. Slices ke order mein badhi hui values ka array return karo, phir $g$, phir faisla ek string mein. Inputs ko mat badalna.
