Jamshedpur ka ek bijli office jaanna chahta hai ki kaunse ghar agla bill late bharenge. Purani table mein `late` us ghar ke liye 1 hai jisne late bhara aur baaki ke liye 0. Table ka ek column payment ke **baad** bhara gaya tha, jaise late fee. Aisa column jawab lagbhag bata hi deta hai, aur jab model sach mein chalega tab wo khaali hoga.

Use dhoondne ke liye har column ko **akele** andaza lagane do, ek cut ke saath. Cut $c$ koi bhi number ho sakta hai, saari values se neeche ya upar bhi. Uske do niyam hain:

- jin gharon mein $x > c$ ho unhe 1 bolo aur baaki ko 0;
- ya ulta: jin gharon mein $x \le c$ ho unhe 1 bolo aur baaki ko 0.

Column ka **score** `n` gharon ka wo sabse bada hissa hai jo aisa koi niyam sahi batata hai, dono niyam aur saare cuts milakar.

**Base** wo hissa hai jo sabko zyada aam wala jawab bolne se sahi hota hai.

Maan lo $W_j$ un gharon ki ginti hai jo column $j$ ka sabse achha niyam galat batata hai, aur $B$ un gharon ki jo base galat batata hai. Column $j$ par **shak** hai jab wo base ki galtiyon ka zyada se zyada `p` percent chhodta hai:

$$B > 0 \quad \text{and} \quad 100 \cdot W_j \le p \cdot B$$

**`column_scores(table, late, p)` likho.** `table` 2-D integer array hai, har ghar ki ek row, aur `late` 0 aur 1 ka 1-D array. `base`, har column ke score ka 1-D array, aur shak wale columns ke numbers badhte kram mein return karo (columns 0 se gine jaate hain). Inputs ko mat badalna.

Ek column mein 50000 alag values ho sakti hain, isliye har cut ke liye saare ghar dobara dekhna bahut dheema hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
