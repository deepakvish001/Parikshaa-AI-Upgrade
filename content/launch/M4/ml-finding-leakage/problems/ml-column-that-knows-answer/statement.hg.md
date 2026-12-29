Wo columns dhoondho jo jawab lagbhag bata dete hain: har column se **akele** `late` (1 jis ghar ne bill der se bhara, warna 0) ka andaaza ek cut se lagwao.

Cut $c$ koi bhi number ho sakta hai, saari values se neeche ya upar bhi. Do rules hain:

- $x > c$ wale gharon ke liye 1 bolo, baaki ke liye 0;
- ya ulta: $x \le c$ wale gharon ke liye 1 bolo, baaki ke liye 0.

Column ka **score** dono rules aur saare cuts mein se `n` gharon ka sabse bada hissa hai jo aisa rule sahi bataye.

**Base** wo hissa hai jo sabke liye zyada aam jawab bolne se sahi hota hai.

$W_j$ wo ghar hain jinhe column $j$ ka best rule galat batata hai, aur $B$ wo jinhe base galat batata hai. Column $j$ **suspicious** hai jab wo base ki galtiyon ke zyada se zyada `p` percent chhode:

$$B > 0 \quad \text{and} \quad 100 \cdot W_j \le p \cdot B$$

**`column_scores(table, late, p)` likho.** `table` 2-D integer array hai, har ghar ki ek row, aur `late` 0 aur 1 ka 1-D array. **Return karo `base`**, har column ke score wala 1-D array, aur suspicious columns ke numbers badhte kram mein (columns 0 se gine jaate hain). Inputs mat badalna.

Ek column mein 50000 alag values ho sakti hain, isliye har cut ke liye saare ghar dobara dekhna bahut slow hai.
