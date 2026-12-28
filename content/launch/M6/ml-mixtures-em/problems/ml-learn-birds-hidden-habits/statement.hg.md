Ek chidiya ke `S` chhupe hue moods hain. Mood har minute badal sakta hai aur tay karta hai ki `M` awaazon mein se kaunsi ki sambhavna zyada hai. Humare paas is chidiya ke kai recorded songs hain aur uski aadaton ka pehla andaaza:

- `start[i]`: song mood `i` mein shuru hone ka chance;
- `trans[i][j]`: mood `i` ke baad mood `j` aane ka chance;
- `emit[i][o]`: mood `i` se awaaz `o` nikalne ka chance.

Songs ek doosre se alag hain: har song `start` se naye sire se shuru hota hai. Song mein awaaz `-1` ek **khoya hua minute** hai: mood tha aur badal bhi sakta tha, par awaaz humne nahi suni, isliye wo minute `emit` ke baare mein kuch nahi batata.

Ek **round** andaaze ko behtar banata hai:

1. Abhi ke andaaze se har song ke chhupe moods ke chances nikalo, us poore song ko dekhkar.
2. **Sab** songs par expected ginti jodo: song kitni baar `i` mein shuru hua, `i` ke baad `j` kitni baar aaya, mood `i` mein awaaz `o` kitni baar **suni** gayi.
3. Naya andaaza paane ke liye ginti ko divide karo. Teeno hisse ek saath badalte hain, step 2 ke baad:

$$\text{start}[i] = \frac{\text{begins in } i}{\text{number of songs}}, \quad \text{trans}[i][j] = \frac{i \text{ then } j}{\sum_{j'} i \text{ then } j'}, \quad \text{emit}[i][o] = \frac{o \text{ heard in } i}{\sum_{o'} o' \text{ heard in } i}$$

Agar `trans` ya `emit` ki kisi row ke neeche wala sum $10^{-9}$ se kam ho, to seekhne ko kuch nahi hai: wo row **apni purani values rakhti hai**.

**`learn_habits(start, trans, emit, songs, rounds)` likho.** Shapes hain `(S,)`, `(S, S)` aur `(S, M)`; `songs` alag alag lambai ke 1-D arrays ki list hai. Theek `rounds` rounds karo. Chaar cheezein return karo: `history`, `rounds` values ki list jisme har round se **pehle** sab songs ka kul log chance (natural log) hai, aur aakhri `start`, `trans` aur `emit`. Inputs ko mat badalna.

Chances 0 ho sakte hain, par pehle andaaze mein har song possible hai. Function ke aas paas ka program cases padhta hai aur result print karta hai.
