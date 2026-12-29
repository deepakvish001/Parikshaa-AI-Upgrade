Mixture-of-experts layer nikaalo: chhota **router** har sawaal ke liye `E` experts (tutors) ko score karta hai aur sirf best `k` jawab dete hain.

Sawaal $i$ `d` numbers ki row $x_i$ hai. Tutor $e$ ko score milta hai

$$s_{ie} = \sum_{j} X_{ij} R_{je}$$

Sabse bade scores wale `k` tutors chune jaate hain. Unke weights **sirf chune hue scores** ka softmax hain, to `k` weights ka jod 1 hai:

$$w_{ie} = \frac{\exp(s_{ie})}{\sum_{c \in \text{chosen}} \exp(s_{ic})}$$

Tutor $e$ $x_i T_e$ jawab deta hai, `m` numbers ki row, jahan $T_e$ tutor ki apni `d` by `m` table hai. Final jawab chune tutors ke jawabon ka weighted sum hai.

**`ask_tutors(X, R, T, k)` likho.** Shapes: `X` (n, d), `R` (d, E) aur `T` (E, d, m). Do arrays return karo:

- chune hue tutors, shape (n, k), 0 se whole numbers, best score pehle. Scores barabar hon to **chhote number** wala tutor pehle.
- jawab, shape (n, m).

Scores hazaaron me ho sakte hain, phir bhi jawab sahi hone chahiye. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
