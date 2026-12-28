`E` tutors mein se har ek ke paas seats ki ginti tay hai, taaki sab tutor ek hi size ki tables par kaam karein. `n` sawaal kram se aate hain, aur har ek ko `k` alag tutor chahiye.

**Ichchhayein.** `S` ki row $i$ mein sawaal $i$ ke scores hain. Uski ichchhayein sabse bade score wale `k` tutor hain, sabse achha pehle. Score barabar ho to **chhota** tutor number pehle. Weights $w$ sirf in `k` scores ka softmax hain.

**Seats.** Har tutor ke paas barabar seats hain: `percent * n * k / (100 * E)` ko **upar** round karke bana poora number. `percent` = 100 ho aur saari ichchhayein barabar bantein to theek utni hi jagah hai.

**Seat kise milti hai.** Pehle saari **pehli** ichchhayein dekhi jaati hain, sawaalon ke kram mein. Phir saari doosri ichchhayein, dobara sawaal 0 se, phir teesri, aur aage bhi aise hi. Tutor ke paas seat bachi ho to ichchha ko seat milti hai. Nahi to ichchha **drop** ho jaati hai. Use kisi aur tutor ko nahi bheja jaata.

**Jawab.** Tutor $e$ sawaal $i$ ka jawab $X_i \odot A_e + H_e$ deta hai, jahan $\odot$ number by number multiply karta hai aur `X`, `A` aur `H` mein `d` columns hain. Sawaal ka jawab uski seat pa chuki ichchhaon par $w$ guna tutor ke jawab ka jod hai. Baaki ke weights dobara **nahi** baante jaate, isliye drop hui ichchha bas kuch nahi jodti.

**`seat_questions(X, S, A, H, k, percent)` likho.** Shapes hain `X` (n, d), `S` (n, E), `A` aur `H` (E, d). Chaar cheezein return karo:

- ek tutor ki seats ki ginti;
- har tutor ki drop hui ichchhaon ki ginti, shape (E,);
- un sawaalon ke number jinhe ek bhi seat nahi mili, badhte kram mein;
- jawab, shape (n, d).

Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
