**3-cycles palatkar jo sabse chhoti result table ban sakti hai, wo batao (ek string ki tarah, dictionary order me).**

`n` players ne har pair ka ek game khela, koi draw nahi. Table me `n` characters ki `n` rows hain: row `i`, column `j` `1` hai agar player `i` ne player `j` ko haraya, warna `0`. Diagonal `0` hai.

Ek move me aise players `x`, `y`, `z` chuno jahan `x` ne `y` ko, `y` ne `z` ko aur `z` ne `x` ko haraya, aur teeno results palat do: ab `y` ne `x` ko, `z` ne `y` ko aur `x` ne `z` ko haraya. Current table par moves dohra sakte ho. Kuch na karna bhi allowed hai.

String row 1, phir row 2, aur aise hi aage hai.

`smallestTable(n, table)` likho (Python aur C me: `smallest_table`) jo us table ki rows lautaye.
