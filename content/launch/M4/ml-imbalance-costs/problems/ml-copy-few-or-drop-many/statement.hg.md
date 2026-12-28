Surat ki ek shop app har search ke liye ek row rakhti hai. Row ka label batata hai ki search kaise khatam hui: kuch nahi kharida, kharida, wapas bheja, wagairah. Kuch labels ki bahut rows hain aur kuch ki kam. Team ko barabar table chahiye aur wo do tareeke aazmati hai. Maano `small` sabse rare label ki rows ki ginti hai aur `big` sabse common label ki.

**Tareeka 1, hatao.** Har row ke paas ek random number `key` hai. Har label mein sabse chhoti keys wali `small` rows rakho; keys barabar hon to chhote index wali row pehle rakhi jaati hai. Jawab saari rakhi hui rows ke indices ki list hai, badhte kram mein.

**Tareeka 2, copy karo.** Saari rows rehti hain, aur `big` se kam rows wale har label ko copies milti hain jab tak uski `big` rows na ho jaayein. Labels ko badhte kram mein lo. Har copy `draw` ka **agla** number kharch karti hai; ye list saare labels ki saanjhi hai. Jis label ki $m$ rows hain, index ke badhte kram mein likhi aur 0 se gini hui, wo number $d$ ke liye is jagah ki row copy karta hai

$$\left\lfloor \frac{d \cdot m}{10000} \right\rfloor$$

(neeche round karke). Copies sirf label ki apni pehli rows se li jaati hain, doosri copies se kabhi nahi. Jawab copy ki gayi rows ke indices ki list hai, usi kram mein jisme wo bani.

**`level_rows(label, key, draw)` likho.** Teeno 1-D whole-number arrays hain; `draw` mein theek utne numbers hain jitni copies chahiye, shayad ek bhi nahi. Dono jawab whole-number arrays ki tarah return karo. Row indices 0 se shuru hote hain. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
