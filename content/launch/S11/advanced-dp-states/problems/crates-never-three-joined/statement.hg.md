Stage floor ek grid hai jisme `h` rows aur `w` columns hain. Har cell khali hai (`.`) ya usme pillar hai (`#`). Stage crew khali cells par prop crates rakhta hai, ek cell me zyada se zyada ek crate.

Do crates **touch** karte hain jab unke cells ki ek side common ho. Jo crates seedhe ya doosre crates ke through touch karte hain, wo ek group banate hain. Safety ke liye **kisi group me 3 ya zyada crates nahi ho sakte**. 1 ya 2 ka group theek hai.

**Zyada se zyada kitne crates rakhe ja sakte hain, aur cells ke kitne alag sets utne tak pahunchte hain**, modulo `1000000007`, ye batao.

Function `placeCrates(grid)` likho (Python aur C me: `place_crates`) jo dono numbers lautaye.
