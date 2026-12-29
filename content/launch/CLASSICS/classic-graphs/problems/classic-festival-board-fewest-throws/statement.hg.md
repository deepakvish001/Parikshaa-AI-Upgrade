**`n × n` board par square `1` se square `n²` tak pahunchne ke sabse kam dice throws batao, ya namumkin ho to `-1`.**

Squares par `1` se `n²` tak **zigzag** numbering hai: square `1` neeche baayen kone me, sabse neeche wali row left se right, uske upar wali right se left, aur aise har row par disha badalti hai. Ek throw me tum chunte ho ki die par `1` se `6` tak kya aaye, aur utne squares aage badhte ho, `n²` se aage kabhi nahi. Jis square par pahunche us par **jump** ho to uski destination par jaana hi padta hai, jo upar bhi ho sakti hai aur neeche bhi. Ek throw me sirf ek jump lagta hai: destination par apna jump ho to bhi wahin ruk jaate ho.

Function `minThrows(n, board)` likho (Python aur C me: `min_throws`). `board` upar se row by row diya hai; `-1` ka matlab koi jump nahi, baaki koi bhi value destination hai.
