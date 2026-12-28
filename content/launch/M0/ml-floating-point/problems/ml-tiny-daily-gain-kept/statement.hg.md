Ek school ke paas kai chhote fund hain. Har din fund mein `g` ka **gain** hota hai, yaani usme rakhe paise ka ek hissa: `g = 0.02` matlab 2 percent zyada, `g = -0.02` matlab 2 percent kam. Din ke baad paisa pehle ka `(1 + g)` guna ho jaata hai.

Kuch gains behad chhote hain, jaise `1e-12` (0.000000000001). Float lagbhag 16 digits rakhta hai, isliye aise gains raaste mein aasani se kho jaate hain.

$d$ dinon mein fund ki **total growth** ye hai:

$$G = (1 + g_1) \cdot (1 + g_2) \cdots (1 + g_d) - 1$$

Yahan $g_j$ din $j$ ka gain hai, aur $G$ wo hissa hai jitna paisa kul mila kar badha.

**`total_growth(gains)` likho.** `gains` 2-D float array hai, `n` rows (funds) aur `d` columns (din). $G$ ki `n` values ka 1-D array return karo. Har jawab ke kam se kam pehle 9 digits sahi hone chahiye, **tab bhi jab jawab bahut chhota ho**. Input ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
