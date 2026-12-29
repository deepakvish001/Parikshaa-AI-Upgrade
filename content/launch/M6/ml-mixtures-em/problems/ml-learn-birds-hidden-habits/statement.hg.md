Kai record kiye gaanon se hidden Markov model ko `rounds` rounds Baum-Welch se behtar banao.

- `start[i]`: gaana mood `i` mein shuru hone ka chance;
- `trans[i][j]`: mood `i` ke baad mood `j` ka chance;
- `emit[i][o]`: mood `i` ke sound `o` dene ka chance.

Gaane independent hain; har ek `start` se naya shuru hota hai. Gaane mein `-1` sound **khoya minute** hai: mood tha aur badal sakta tha, par ye minute `emit` ke baare mein kuch nahi batata.

Ek **round**:

1. Abhi ke guess se har gaane ke liye, poora gaana diya hone par, chhupe moods ke chances nikaalo.
2. **Saare** gaanon par expected counts jodo: gaana kitni baar `i` mein shuru hua, `i` ke baad kitni baar `j`, mood `i` mein sound `o` kitni baar **suna** gaya.
3. Bhaag dekar naya guess lo. Teeno hisse ek saath badalte hain:

$$\text{start}[i] = \frac{\text{begins in } i}{\text{number of songs}}, \quad \text{trans}[i][j] = \frac{i \text{ then } j}{\sum_{j'} i \text{ then } j'}, \quad \text{emit}[i][o] = \frac{o \text{ heard in } i}{\sum_{o'} o' \text{ heard in } i}$$

`trans` ya `emit` ki kisi row ke neeche wala jod $10^{-9}$ se kam ho to wo row **purani values rakhti hai**.

**`learn_habits(start, trans, emit, songs, rounds)` likho.** Shapes `(S,)`, `(S, S)`, `(S, M)`; `songs` alag lambai ke 1-D arrays ki list. Theek `rounds` rounds karo. **Chaar cheezein return karo:** `history`, har round se **pehle** saare gaanon ke total log chance (natural log) ki `rounds` values, aur aakhri `start`, `trans` aur `emit`. Inputs mat badalna.

Chances 0 ho sakte hain, par pehle guess mein har gaana mumkin hai.
