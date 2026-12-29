Har query ke liye pages ko BM25 score se rank karo, jo lambe pages ko sirf size se jeetne nahi deta.

Word $w$ aur page $D$ ke liye: $f$ page par $w$ kitni baar hai, $|D|$ uske words ki ginti (repeats samet), $\text{avg}$ saare `N` pages (khaali bhi) par mean $|D|$, $n_w$ $w$ wale pages.

$$\text{rare}(w) = \ln\left(1 + \frac{N - n_w + 0.5}{n_w + 0.5}\right)$$

$$\text{gain}(w, D) = \text{rare}(w) \cdot \frac{f \cdot (k_1 + 1)}{f + k_1 \cdot \left(1 - b + b \cdot \frac{|D|}{\text{avg}}\right)}$$

Page par na hone wala word 0 gain karta hai, $k_1 = 0$ par bhi. Page ka score query words par gains ka sum hai; query mein do baar likha word **do baar judta** hai.

**`find_pages(words, lens, V, queries, k1, b, top)` likho.** `words` 1-D integer array hai: page 0 ke words, phir page 1 ke, aur aage; `lens` `(N,)` har page ke words ki ginti. Words 0 se `V - 1`. `queries` 1-D integer arrays ki list. Har query ke liye page numbers aur scores return karo. Scores 9 decimals tak round; bada pehle, tie mein **chhota page number**. Zyada se zyada `top` pages do, score 0 wala kabhi nahi.
