Ek chhoti railway me `n` stations hain. `n - 1` tracks unhe aise jodte hain ki kisi bhi station se kisi bhi station tak ja sakte hain (ek tree). Monsoon me station `i` `p[i]` percent probability se khula rehta hai, baaki stations se independent. Track tabhi chalta hai jab uske **dono** stations khule hon.

Jo khule stations ek dusre tak pahunch sakte hain wo ek **piece** hain. Maan lo `X` pieces ki ginti hai (saare station band hon to `0`).

`X` ka **variance** batata hai ki `X` apne average ke aas paas kitna hilta hai: ye `E[(X - E[X])^2]` hai, jo `E[X^2] - E[X]^2` ke barabar hai. Yahan `E[..]` ka matlab hai saare outcomes ka average, har ek apni probability ke weight ke saath.

**`X` ka variance modulo `998244353` nikalo.** Variance ek fraction `a/b` hai; `a * b^(-1)` modulo `998244353` print karo, jahan `b^(-1)` wo number hai jise `b` se multiply karne par `1` milta hai.

Function `pieceVariance(n, p, parent)` likho (Python aur C me: `piece_variance`).
