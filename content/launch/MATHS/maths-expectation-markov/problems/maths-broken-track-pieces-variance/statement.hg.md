`n` stations ka ek tree hai jisme `n - 1` tracks hain. Station `i` `p[i]` percent probability se khula rehta hai, baaki se independent. Track tabhi chalta hai jab uske **dono** stations khule hon. Jo khule stations ek doosre tak pahunch sakte hain wo ek **piece** hain, aur `X` pieces ki ginti hai (saare band hon to `0`).

**`X` ka variance modulo `998244353` nikalo.**

- **Variance** batata hai ki `X` apne average ke aas paas kitna hilta hai: `E[(X - E[X])^2]`, jo `E[X^2] - E[X]^2` ke barabar hai. `E[..]` saare outcomes ka probability wala average hai.
- Variance ek fraction `a/b` hai; `a * b^(-1)` modulo `998244353` print karo, jahan `b^(-1)` ko `b` se multiply karne par `1` milta hai.

Function `pieceVariance(n, p, parent)` likho (Python aur C me: `piece_variance`).
