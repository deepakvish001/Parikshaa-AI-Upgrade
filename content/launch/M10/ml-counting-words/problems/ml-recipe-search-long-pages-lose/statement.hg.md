Ek recipe site par `N` pages aur ek search box hai. Lambe page mein bahut words hote hain, isliye wo sirf size se har search jeet jaata. Ye score zyada insaaf karta hai.

Word $w$ aur page $D$ ke liye:

- $f$ batata hai ki $w$ page par kitni baar hai, aur $|D|$ page ke words ki ginti hai, dohraav ke saath;
- $\text{avg}$ saare `N` pages par $|D|$ ka mean hai, khaali pages bhi gine jaate hain;
- $n_w$ un pages ki ginti hai jinpar $w$ kam se kam ek baar hai.

$$\text{rare}(w) = \ln\left(1 + \frac{N - n_w + 0.5}{n_w + 0.5}\right)$$

$$\text{gain}(w, D) = \text{rare}(w) \cdot \frac{f \cdot (k_1 + 1)}{f + k_1 \cdot \left(1 - b + b \cdot \frac{|D|}{\text{avg}}\right)}$$

Jo word page par nahi hai uska gain 0 hai, $k_1 = 0$ hone par bhi. Page ka score query ke words par gains ka sum hai; query mein do baar likha word **do baar juda** jaata hai.

**`find_pages(words, lens, V, queries, k1, b, top)` likho.** `words` 1-D integer array hai jismein page 0 ke words, phir page 1 ke, aur aise hi aage hain; `lens` ki shape `(N,)` hai aur usmein har page ke words ki ginti hai. Words 0 se `V - 1` tak ke numbers hain. `queries` 1-D integer arrays ki list hai. Har query ke liye arrays ka ek pair return karo: page numbers aur scores. Scores ko 9 decimals tak round karo; sabse bada pehle, aur barabar hon to **chhota page number** pehle. Zyada se zyada `top` pages do, aur score 0 wala page kabhi nahi.
