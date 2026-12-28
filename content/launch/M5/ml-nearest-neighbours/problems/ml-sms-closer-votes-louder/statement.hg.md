Ek phone har SMS ko `C` folders mein se ek mein daalta hai. SMS `d` ginti ki ek row hai (digits, links, capital letters waghera). Naye message ke sabse paas ke `k` purane message vote dete hain, par jo message lagbhag waisa hi hai uski ginti us se zyada honi chahiye jo bas thoda sa milta hai.

$r_i$ naye message se purane message $i$ ki Euclidean distance hai, aur uske vote ka weight hai

$$w_i = \frac{1}{r_i}, \qquad r_i = \sqrt{\sum_{j=1}^{d} (x_{ij} - q_j)^2}$$

Folder $c$ ka share wo weight hai jo use mila, divided by $k$ voters ka kul weight.

- Voters sabse chhoti distance wali `k` rows hain. Do barabar door hon, to **chhota row index** pehle aata hai.
- **Exact match:** agar `k` voters mein se ek ya zyada ki distance 0 hai, to sirf wahi voters gine jaate hain, har ek ka weight 1. Baaki ka weight 0.
- Jawab sabse bade share wala folder hai. Jin shares ka farq zyada se zyada `1e-9` ho wo barabar hain, aur tab **sabse chhota folder number** jeetta hai.

**`folder_shares(X, folder, q, k, C)` likho.** `X` shape `(n, d)` ka integer array hai, `folder` ki length `n` hai aur values 0 se `C - 1` tak, `q` ki length `d` hai. Chuna hua folder aur `C` shares ka float array return karo; shares ka jod 1 hai. Jis folder ka koi voter nahi, uska share 0 hai. Inputs ko mat badalna.
