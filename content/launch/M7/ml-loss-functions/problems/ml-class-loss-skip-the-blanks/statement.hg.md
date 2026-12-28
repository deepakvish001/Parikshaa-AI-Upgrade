Ek purane khata mein kuch entries ke saamne category likhi hi nahi hai. Ek model `k` categories mein se ek bharna seekhta hai. Har entry ke liye wo `k` raw scores deta hai, yaani **logits** $z$. Row $i$ mein category $j$ ka chance hai

$$p_{ij} = \frac{\exp(z_{ij})}{\sum_c \exp(z_{ic})}$$

Label $y_i$ sahi category hai, 0 se `k - 1` tak. Jis row ka label number `blank` ke barabar ho, wo kabhi bhari hi nahi gayi: wo kuch nahi sikhati. Number `blank` negative ho sakta hai, lekin 0 se `k - 1` mein se bhi ho sakta hai; tab wo category kabhi seekhi nahi jaati.

$K$ un rows ka set hai jo blank nahi hain. Loss sirf unhi rows ka mean hai:

$$L = \frac{1}{|K|} \sum_{i \in K} -\log(p_{i y_i})$$

**`filled_rows_bill(logits, label, blank)` likho.** `logits` `(n, k)` shape ka float array hai, `label` `(n,)` shape ka whole-number array. Loss $L$ aur `(n, k)` shape ka array return karo jisme uske slopes $\partial L / \partial z_{ij}$ hon. Blank row ka slope har jagah 0 hai. Agar saari rows blank hon, to loss `0.0` hai aur saare slopes 0.

`log` natural log hai. Logits ka size 1000 tak jaata hai, aur tumhara jawab wahan bhi sahi hona chahiye. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
