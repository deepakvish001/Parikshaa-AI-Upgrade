Sports day par teacher ke paas `n` scores hain. Paas hone ka rule har event mein badalta hai, isliye har rule ek C function hai jo function pointer ki tarah diya jaata hai.

**`int countPass(const int *a, int n, int limit, int (*rule)(int value, int limit))` likho.** Ye batata hai ki `n` values mein se kitni `rule` paas karti hain.

- `rule` "nahi" ke liye `0` aur "haan" ke liye **koi bhi doosra number** deta hai. Wo number bada ya negative bhi ho sakta hai.
- Har value ke liye `rule` theek ek baar call karo, pehli value se aakhri tak.

Function ke aas paas ka program likha hua hai. Wo har query ke liye apne chaar rules mein se ek chunta hai, aur rule tak pahunchne wali values ko order mein record bhi karta hai.
