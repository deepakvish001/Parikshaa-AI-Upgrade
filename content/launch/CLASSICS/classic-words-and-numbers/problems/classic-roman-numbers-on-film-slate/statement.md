**For each token, print the other form:** a number becomes a Roman numeral, a numeral becomes a number.

Roman letters are `I`=1, `V`=5, `X`=10, `L`=50, `C`=100, `D`=500, `M`=1000. Letters are added from left to right, but a smaller letter before a bigger one is subtracted. Only these pairs are used: `IV`=4, `IX`=9, `XL`=40, `XC`=90, `CD`=400, `CM`=900. A letter repeats at most three times in a row.

Write the function `convert(token)` that returns the other form as a string (in C it writes into `out`).
