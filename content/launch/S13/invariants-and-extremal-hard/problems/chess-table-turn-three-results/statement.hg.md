Ek chess club me `n` players ne har pair ke liye ek game khela hai. Koi game draw nahi hua. Result table me `n` characters ki `n` rows hain: row `i` aur column `j` ka character `1` hai agar player `i` ne player `j` ko haraya, warna `0`. Diagonal par `0` hai.

Club ka shararati Bittu ek hi tarah ki trick se table badalta hai. Wo teen players `x`, `y`, `z` dhoondhta hai jisme `x` ne `y` ko, `y` ne `z` ko aur `z` ne `x` ko haraya ho. Phir wo teeno results palat deta hai: ab `y` ne `x` ko, `z` ne `y` ko aur `x` ne `z` ko haraya. Wo ye trick jitni baar chahe kar sakta hai, har baar us table par jo abhi hai.

Table ko ek lambi string ki tarah padho: row 1, phir row 2, aur aage bhi aise hi.

**Dictionary order me sabse chhoti aisi string dhoondho jis tak Bittu pahunch sakta hai.** Kuch na karna bhi allowed hai.

Function `smallestTable(n, table)` likho (Python aur C me: `smallest_table`) jo us table ki rows lautaye.
