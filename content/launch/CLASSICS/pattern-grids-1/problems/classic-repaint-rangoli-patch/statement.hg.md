Diwali par Meena ne square tiles wale floor par rang ka powder bhara hai. Floor ek grid hai, aur `grid[i][j]` row `i` aur column `j` wali tile ka colour number hai.

Wo ek start tile (`row`, `col`) aur ek naya colour `colour` chunti hai. Start tile ka **patch** wo start tile aur har wo tile hai jahan us se upar, neeche, left ya right ke steps se pahunch sakte hain, **sirf start tile ke purane colour wali tiles par chalte hue**. Jo tiles sirf kone par milti hain wo judi nahi hain.

**Is patch ki har tile ko naya colour do aur grid return karo.** Baaki saari tiles waisi hi rehti hain. Naya colour purane ke barabar bhi ho sakta hai.

Function `repaint(grid, row, col, colour)` likho jo grid lautaye (C me wo grid ko wahin badalta hai). Rows aur columns `0` se gine jaate hain.
