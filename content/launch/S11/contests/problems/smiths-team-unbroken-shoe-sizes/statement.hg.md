`n` lohaar ek tree banate hain: lohar `1` root hai, aur baaki har lohar `i` ne ek chhote number wale ustad `boss[i]` se seekha. Har lohar naal ka theek ek size `size[i]` banata hai; kai lohar ek hi size bana sakte hain.

Lohar ki **team** me wo khud, uske shagird, unke shagird, aur aise hi sab aate hain.

Team ek **run** `x, x+1, ..., y` bhar sakti hai agar usme ke har size ko team ka koi na koi lohar banata ho. Uski lambai `y - x + 1` hai.

**Har lohar ke liye batao ki uski team sabse lambi kitni lambi run bhar sakti hai.**

Function `longestRuns(n, boss, size)` likho (Python aur C me: `longest_runs`) jo ye `n` lambaiyan lautaye.
