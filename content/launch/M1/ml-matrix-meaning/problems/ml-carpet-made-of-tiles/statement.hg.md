Ek bunkar ke bade carpet ka plan table `M` hai, jo **tiles** mein kata hai. Isme tiles ki `R` rows aur tiles ke `C` columns hain. Tile row $i$ ki sab tiles `heights[i]` numbers oonchi hain, tile column $j$ ki sab tiles `widths[j]` numbers chaudi hain; size har row aur har column mein alag ho sakta hai. Ginti 0 se shuru hoti hai.

Tile teen tarah ki hoti hai:

- **full**: numbers ka ek table
- **plain**: identity ka `c` guna: middle line par `c` aur baaki 0; aisi tile hamesha square hoti hai
- **empty**: saare numbers 0 hain

Oon ki list `X` mein `M` ke har column ke liye ek row hai, aur `k` columns hain. `X` ko aada kaat kar tukde $X_0, X_1, \ldots$ banao, jinmein `widths[0]`, `widths[1]`, ... rows hon. Tab jawab $Y = MX$ bhi tukdon mein aata hai, `heights[0]`, `heights[1]`, ... rows ke:

$$Y_i = \sum_{j=0}^{C-1} M_{ij} X_j$$

**`carpet_times(heights, widths, tiles, X)` likho.** `heights` aur `widths` poore numbers ki lists hain. `tiles` ek dictionary hai: full tile ke liye `tiles[(i, j)]` ek 2-D float array hai aur plain tile ke liye ek seedha `float` `c`; jo jagah usmein nahi hai wo empty hai. `X` ek 2-D float array hai. `Y` ko 2-D array mein uski saari rows ke saath return karo. Inputs ko mat badalna.

`M` mein 60000 rows aur 60000 columns ho sakte hain: ye 3.6 billion numbers hote, isliye use banaya nahi ja sakta.
