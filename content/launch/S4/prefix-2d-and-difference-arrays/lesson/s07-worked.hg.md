Hal kiye udaharan 1 se 3 pichhle sections me hain. 4th dono tools ko saath laata hai aur bade grid ko achhe se rakhta hai.

Ek shehar ke wards `n` rows aur `m` columns ke grid me hain. Paani ke tankers ke `k` rounds hain. Har round ek rectangle ke har ward ko `x` litres deta hai. Saare rounds ke baad `q` sawaal aate hain: ek rectangle ke wards ko kitne litres gaye?

1. Har round ko 2D difference grid me mark karo: 4 kone, O(1).
2. Pass 1: difference ka 2D prefix har ward ke litres deta hai.
3. Pass 2: litres ka 2D prefix rectangle sums ki table deta hai.
4. Har sawaal ka jawab 4-term formula se do, O(1).

Dono passes **ek hi array me** chalte hain, kyunki har cell sirf upar aur left ke cells padhta hai, jo ho chuke hain.

Grid **1 flat array** hai jisme `(n+2) · (m+2)` cells hain: cell `(i, j)` index `i · (m+2) + j` par rehta hai. Memory ka 1 block chalne me tez hai.

Input me 4 rows, 6 columns, 3 rounds aur 3 sawaal hain:

| round | rows | columns | litres |
|---|---|---|---|
| 1 | 1 se 2 | 1 se 6 | 1000000000 |
| 2 | 2 se 4 | 3 se 4 | 700000000 |
| 3 | 3 se 4 | 1 se 6 | 5 |

Poore shehar ko 12 · 1000000000 + 6 · 700000000 + 12 · 5 = 16200000060 litres milte hain, 2^31 - 1 se bahut upar. Isliye har cell C++ me `long long` aur Java me `long` hai. Rows 2 se 3 aur columns 3 se 4 ko 4800000010 milte hain. Wards `(4, 1)` aur `(4, 2)` ko sirf round 3 mila, to unka jawab 10 hai.
