Starter ka **`fill_rows(notes, width)` theek karo**: ye kai chhote notes ko ek training row me pack karta hai aur usme bugs hain. Ye kabhi crash nahi hota, par note ke pehle words ka andaaza aise lagta hai jaise pichhla note matter karta ho.

`notes` 1-D integer arrays ki list hai, har ek me 1 se `width` words. Notes aise behave karein jaise har ek akela ho:

1. **Packing.** Notes ko diye order me lo. Note pichhle ke theek peeche jaata hai agar poora current row me fit ho; warna nayi row shuru karta hai, aur purani row dobara use nahi hoti. Jo jagah koi note nahi bharta wo **empty** hai.
2. **`tokens`**, shape `(R, width)`: words; empty jagah par `0`. Number `0` asli word bhi hai.
3. **`places`**, shape `(R, width)`: word ki apne note ke andar jagah, 0 se; empty par `0`.
4. **`may_look`**, boolean, shape `(R, width, width)`: `may_look[r, i, j]` true hai jab row `r` ki jagah `i` jagah `j` ko dekh sakti hai: dono same note ke words hon aur `j ≤ i`. Empty jagah kuch nahi dekhti aur use koi nahi dekhta.
5. **`goals`**, shape `(R, width)`: usi note ka agla word, jise model ko guess karna hai; note ke aakhri word aur empty jagah par `-1`.

**`tokens, places, may_look, goals` return karo.** Do notes me same words ho sakte hain aur phir bhi wo do notes hain.
