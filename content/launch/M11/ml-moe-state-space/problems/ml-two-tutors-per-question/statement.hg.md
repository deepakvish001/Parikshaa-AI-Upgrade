Ek coaching centre mein `E` tutor hain. Har sawaal sabse poochhna mehnga hai, isliye ek chhota **router** tutors ko score deta hai aur sirf sabse achhe `k` jawab dete hain.

Sawaal $i$ `d` numbers ki ek row $x_i$ hai. Tutor $e$ ko ye score milta hai

$$s_{ie} = \sum_{j} X_{ij} R_{je}$$

Sabse bade score wale `k` tutor chune jaate hain. Unke weights **sirf chune hue scores** ka softmax hain, isliye `k` weights ka jod 1 hota hai:

$$w_{ie} = \frac{\exp(s_{ie})}{\sum_{c \in \text{chosen}} \exp(s_{ic})}$$

Tutor $e$ ka jawab $x_i T_e$ hai, `m` numbers ki ek row, jahan $T_e$ us tutor ki apni `d` by `m` table hai. Aakhri jawab chune hue tutors ke jawabon ka weighted sum hai.

**`ask_tutors(X, R, T, k)` likho.** Shapes hain `X` (n, d), `R` (d, E) aur `T` (E, d, m). Do arrays return karo:

- chune hue tutor, shape (n, k), 0 se shuru poore numbers, sabse achha score pehle. Score barabar hon to **chhote number** wala tutor pehle aata hai.
- jawab, shape (n, m).

Scores hazaaron mein ho sakte hain, phir bhi jawab sahi aana chahiye. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
