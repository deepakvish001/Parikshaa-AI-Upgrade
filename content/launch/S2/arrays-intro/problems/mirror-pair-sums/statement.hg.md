**Har aamne-saamne ke pair ke numbers bahar se andar jodo aur sums print karo.**

Numbers ek patti ke `n` boxes me hain jise beech se moda jaata hai: box 1 aakhri box se milta hai, box 2 second-last se, aur aise hi. `n` **odd** ho to beech wala box **khud par** aata hai, to wo **khud me judta** hai (`9` se `9 + 9 = 18`); ye aakhri print hota hai. To `(n + 1) / 2` sums hain, neeche round karke: `n = 5` ke liye `3`, `n = 4` ke liye `2`.

`mirrorPairSums(a)` likho. Ye naya array return kare jiske box `i` me `a[i] + a[n - 1 - i]` ho, har `i` `0` se `(n - 1) / 2` tak. Numbers `2000000000` tak ho sakte hain, to sum 32-bit `int` paar kar sakta hai. Aas-paas ka program array ek line me single spaces ke saath print karta hai.
