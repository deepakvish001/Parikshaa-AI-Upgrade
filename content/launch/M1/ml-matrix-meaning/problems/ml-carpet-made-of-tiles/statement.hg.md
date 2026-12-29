$Y = MX$ nikaalo, jahan badi table `M` sirf blocks (**tiles**) me di gayi hai.

`M` me `R` tile rows aur `C` tile columns hain. Tile row $i$ ki tiles `heights[i]` oonchi hain; tile column $j$ ki `widths[j]` chaudi. Ginti 0 se. Tile teen tarah ki:

- **full**: numbers ki table;
- **plain**: identity ka `c` guna (beech ki line par `c`, baaki 0); hamesha square;
- **empty**: saare zeros.

`X` me `M` ke har column ki ek row aur `k` columns hain. `X` ko aadi kaat kar `widths[0]`, `widths[1]`, ... rows ke tukde $X_0, X_1, \ldots$ banao. $Y$ `heights[0]`, `heights[1]`, ... rows ke tukdon me aata hai:

$$Y_i = \sum_{j=0}^{C-1} M_{ij} X_j$$

**`carpet_times(heights, widths, tiles, X)` likho.** `heights` aur `widths` poore numbers ki lists hain. `tiles` dictionary hai: `tiles[(i, j)]` full tile ke liye 2-D float array aur plain tile ke liye seedha `float` `c`; jo jagah nahi hai wo empty. `X` 2-D float array hai.

**Saari rows wala 2-D array `Y` return karo.** Inputs ko mat badalna.

`M` me 60000 rows aur 60000 columns ho sakte hain, 3.6 billion numbers, to use bana nahi sakte.
