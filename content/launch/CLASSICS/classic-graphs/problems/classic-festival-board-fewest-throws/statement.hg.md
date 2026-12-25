Diwali mele me zameen par `n × n` squares ka bada board bana hai. Squares par `1` se `n²` tak **zigzag** numbering hai: square `1` neeche baayen kone me hai, sabse neeche wali row left se right chalti hai, uske upar wali right se left, aur aise har row par disha badalti hai.

Tum square `1` se shuru karte ho. Ek throw me tum chunte ho ki die par `1` se `6` tak kya aaye, aur utne squares aage badhte ho, `n²` se aage kabhi nahi. Jis square par pahunche us par **jump** ho to uski destination par jaana hi padta hai, jo upar bhi ho sakti hai aur neeche bhi. Ek throw me sirf ek jump lagta hai: destination par apna jump ho to bhi tum wahin ruk jaate ho.

**Square `n²` tak pahunchne ke liye sabse kam throws batao, ya pahunchna namumkin ho to `-1`.**

Function `minThrows(n, board)` likho (Python aur C me: `min_throws`). `board` upar se row by row diya hai; `-1` ka matlab koi jump nahi, baaki koi bhi value destination hai.
