`n` sawaalon ko har ek ke `k` experts (tutors) ke paas bhejo, jahan har tutor ki seats fixed hain, aur answers nikaalo.

**Wishes.** `S` ki row $i$ me sawaal $i$ ke scores hain. Uski wishes sabse bade scores wale `k` tutors hain, best pehle. Barabar scores: **chhota** tutor number pehle. Weights $w$ sirf in `k` scores ka softmax hain.

**Seats.** `E` tutors me se har ek ki seats barabar hain, whole number `percent * n * k / (100 * E)` **upar** round kiya hua. `percent` = 100 par, wishes barabar bant jaayein to theek utni jagah hai.

**Seat kise milti hai.** Pehle saari **pehli** wishes sawaalon ke order me dekhi jaati hain. Phir saari doosri wishes, dobara sawaal 0 se, phir teesri, aur aage. Tutor ke paas seat ho to wish ko milti hai. Na ho to wish **drop** ho jaati hai. Wo doosre tutor ko nahi jaati.

**Answers.** Tutor $e$ sawaal $i$ ka jawab $X_i \odot A_e + H_e$ deta hai, jahan $\odot$ number se number guna karta hai aur `X`, `A`, `H` me `d` columns hain. Sawaal ka jawab uski seat wali wishes par $w$ guna tutor ke jawab ka sum hai. Baakiyon ke weights dobara **nahi** baante jaate, to dropped wish kuch nahi jodti.

**`seat_questions(X, S, A, H, k, percent)` likho.** Shapes: `X` (n, d), `S` (n, E), `A` aur `H` (E, d). Chaar cheezein return karo:

- ek tutor ki seats ki ginti;
- har tutor ki dropped wishes ki ginti, shape (E,);
- un sawaalon ke numbers jinhe ek bhi seat nahi mili, badhte order me;
- answers, shape (n, d).

Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
