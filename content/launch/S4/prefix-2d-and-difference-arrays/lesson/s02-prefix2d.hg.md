Grid ko 1-based rakho: rows 1 se `n`, columns 1 se `m`. Row `i` aur column `j` ki value `a[i][j]` hai. `(n+1) × (m+1)` size ki ek table `P` banao, jisme row 0 aur column 0 poore 0 hain.

`P[i][j]` **top-left rectangle** ka jod hai: `(1, 1)` se `(i, j)` tak ka har cell. To `P[2][3]` rows 1 se 2 aur columns 1 se 3 ka jod hai.

Ye raha tea estate, 4 rows aur 5 columns, kg me:

| a | c1 | c2 | c3 | c4 | c5 |
|---|---|---|---|---|---|
| r1 | 4 | 2 | 7 | 1 | 3 |
| r2 | 6 | 5 | 2 | 8 | 1 |
| r3 | 3 | 9 | 4 | 2 | 6 |
| r4 | 7 | 1 | 5 | 3 | 2 |

Aur ye rahi uski prefix table, row 0 aur column 0 ke bina:

| P | c1 | c2 | c3 | c4 | c5 |
|---|---|---|---|---|---|
| r1 | 4 | 6 | 13 | 14 | 17 |
| r2 | 10 | 17 | 26 | 35 | 39 |
| r3 | 13 | 29 | 42 | 53 | 63 |
| r4 | 20 | 37 | 55 | 69 | 81 |

Jaancho: `P[2][2]` 4 + 2 + 6 + 5 = 17 ko dhakta hai, aur `P[4][5] = 81` poora estate hai.

**Table banana.** Har cell 3 aise cells se aata hai jo tumhare paas pehle se hain:

**P[i][j] = a[i][j] + P[i-1][j] + P[i][j-1] - P[i-1][j-1]**

Ise row-dar-row, left se right bharo, taaki upar wala cell aur left wala cell hamesha taiyaar rahe. Ye 1 pass hai: O(n·m) time aur memory.

**Query ka jawab.** Top-left `(r1, c1)` se bottom-right `(r2, c2)` tak ke rectangle ka jod ye hai:

**sum = P[r2][c2] - P[r1-1][c2] - P[r2][c1-1] + P[r1-1][c1-1]**

Ye 4 reads hain. `q` queries ke saath kul **O(n·m + q)** hai. Har rectangle par loop har query par `n·m` tak leta hai. 10^5 queries wale 1000 × 1000 grid par wo 10^11 steps hain, lagbhag 1.1 · 10^6 ke muqaable.

Agla section dikhata hai ki signs `-`, `-` aur `+` kyun hain.
