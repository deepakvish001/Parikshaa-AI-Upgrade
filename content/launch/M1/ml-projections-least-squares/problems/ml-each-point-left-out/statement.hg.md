Surveyors ne ek pahaad ke map ke liye `m` nishaanon ki height naapi. Table `A` ki row $i$ mein nishaan $i$ ke `n` numbers hain (ek 1, kitna east, kitna north, waghairah) aur `y[i]` uski height hai. Map ki heights un weights $c$ se aati hain jo $\sum_i (y_i - \sum_j A_{ij} c_j)^2$ ko sabse chhota banate hain.

Jis map ko banane mein nishaan ne madad ki, uspar wo hamesha achha dikhta hai. Isliye office har nishaan $i$ ka imaandaar test chahta hai:

1. nishaan $i$ ko chhodo aur baaki $m - 1$ nishaanon se sabse achhe weights $c^{(i)}$ nikalo
2. unse nishaan $i$ ki height ka andaaza lagao
3. **left-out error** asli height minus ye andaaza hai

$$e_i = y_i - \sum_j A_{ij} \, c^{(i)}_j$$

Kabhi baaki nishaan weights ko tay nahi kar paate: unke liye kai lists barabar achhi hoti hain. Aisa nishaan **alone** hai, aur uska error `nan` hai.

**`left_out_errors(A, y)` likho.** `A` ek `(m, n)` float array hai aur `y` mein `m` numbers hain. `m` left-out errors nishaanon ke kram mein return karo, aur jo nishaan alone ho uske liye `np.nan`. Saare `m` nishaan milkar weights ko hamesha tay karte hain.

15000 tak nishaan hote hain: har nishaan ke liye baaki saare nishaan dobara dekhne ka time nahi hai, aur `m` by `m` numbers ki table ke liye memory nahi hai.
