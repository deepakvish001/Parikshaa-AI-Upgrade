Ek tile ke jude hue patch ko naye rang se rango. Floor grid me `grid[i][j]` row `i` aur column `j` wali tile ka colour number hai. Tumhe ek start tile (`row`, `col`) aur naya colour `colour` milta hai.

**Patch** me start tile aur har wo tile hai jahan us se upar, neeche, left ya right ke steps se pahunch sakte hain, **sirf start tile ke purane colour wali tiles par chalte hue**. Jo tiles sirf kone par milti hain wo judi nahi hain.

**Is patch ki har tile ko naya colour do aur grid return karo.** Baaki saari tiles waisi hi rehti hain. Naya colour purane ke barabar bhi ho sakta hai.

Function `repaint(grid, row, col, colour)` likho jo grid lautaye (C me wo grid ko wahin badalta hai). Rows aur columns `0` se gine jaate hain.
