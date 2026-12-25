Gaon ke ek show me chairs ki `n` rows hain aur har row me `m` chairs. Row `1` stage ke paas hai. `height[r][c]` row `r` ki chair `c` par baithe insaan ki height hai, aur `0` ka matlab chair khali hai.

Log stage ko thoda tirchha bhi dekhte hain. Isliye chair `c` wale insaan ko **saaf view** tabhi milta hai jab wo aage ki rows (chhota row number) me chair `c - 1`, `c` ya `c + 1` par baithe har insaan se **strictly lamba** ho. Grid ke bahar ki chairs chhod do, aur ek hi row ke log ek doosre ko nahi rokte.

**Gino ki kitne logon ko saaf view milta hai.** Khali chairs nahi gini jaati.

Function `clearViews(height)` likho (Python aur C me: `clear_views`).
