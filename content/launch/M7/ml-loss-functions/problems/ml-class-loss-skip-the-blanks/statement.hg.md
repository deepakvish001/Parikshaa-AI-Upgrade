Cross-entropy loss aur uske slopes nikaalo, aur jin rows ka label nahi hai unhe chhod do.

**`filled_rows_bill(logits, label, blank)` likho.**

- `logits`: `(n, k)` shape ka float array, `k` categories ke raw scores $z$.
- `label`: `(n,)` shape ka whole-number array, sahi category $y_i$, 0 se `k - 1` tak.
- `blank`: jis row ka label is number ke barabar ho, wo skip hoti hai. Ye negative ho sakta hai, ya 0 se `k - 1` mein se ek; tab wo category kabhi seekhi nahi jaati.

Row $i$ mein category $j$ ka chance hai

$$p_{ij} = \frac{\exp(z_{ij})}{\sum_c \exp(z_{ic})}$$

$K$ un rows ka set hai jo blank nahi hain. Loss sirf unhi rows ka mean hai:

$$L = \frac{1}{|K|} \sum_{i \in K} -\log(p_{i y_i})$$

**Return karo** loss $L$ aur `(n, k)` shape ka array jisme slopes $\partial L / \partial z_{ij}$ hon. Blank row ka slope har jagah 0 hai. Saari rows blank hon to loss `0.0` hai aur saare slopes 0.

`log` natural log hai. Logits ka size 1000 tak jaata hai, aur jawab wahan bhi sahi hona chahiye. Inputs ko mat badalna.
