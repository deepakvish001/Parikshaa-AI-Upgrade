Har fund ke liye $d$ dino ki total growth lautao, jo bahut chhoti hone par bhi sahi ho.

Har din fund ka paisa pehle ka `(1 + g)` guna ho jaata hai, jahan **gain** `g` us din ka hissa hai: `g = 0.02` matlab 2 percent zyada, `g = -0.02` matlab 2 percent kam. Kuch gains `1e-12` (0.000000000001) jitne chhote hain. Float lagbhag 16 digits rakhta hai, isliye aise gains aasani se kho jaate hain.

$$G = (1 + g_1) \cdot (1 + g_2) \cdots (1 + g_d) - 1$$

Yahan $g_j$ din $j$ ka gain hai, aur $G$ wo hissa hai jitna paisa kul milakar badha.

**`total_growth(gains)` likho.** `gains` 2-D float array hai jisme `n` rows (funds) aur `d` columns (days) hain.

**$G$ ki `n` values wala 1-D array return karo.** Har jawab ke kam se kam 9 leading digits sahi hone chahiye, **tab bhi jab jawab bahut chhota ho**. Input ko mat badalna.

Aas paas ka program cases padhta hai aur results print karta hai.
