Chhote `r` by `w` board se har shop ke parcels andaaze se gino (count-min sketch, conservative update).

**`board_counts(ids, amounts, asked, a, b, p, w)` likho.** `ids`, `amounts`, `asked` 1-D integer arrays hain; `a`, `b` ki length `r`. Saari cells 0 se shuru. Row `j` mein shop `x` is column ko use karti hai:

$$h_j(x) = \big((a_j \cdot x + b_j) \bmod p\big) \bmod w$$

Shop ki **reading** uske `r` cells mein sabse chhota. Scans order mein aate hain: scan `i` kehta hai shop `ids[i]` ne `amounts[i]` parcels diye. Scan se **pehle** ki reading $m$ aur $v = m + \text{amount}$ ho to uske `r` cells mein se jo $v$ se **neeche** hain unhe $v$ tak uthao; baaki waise hi.

Saare scans ke baad return karo:

- `asked` wali shops ki readings, usi order mein (shop kabhi aayi hi na ho sakti hai);
- limit $\frac{e}{w} \cdot N$, $e = 2.71828...$ aur $N$ saare amounts ka jod;
- **worst excess**: scans mein aayi **saari** alag shops par reading minus asli total ka sabse bada.
