At every family wedding, cousin Tanu makes the hashtag. She has her own rule: write the two names one above the other and read the letters in a **zigzag**, top, bottom, top, bottom. For `riya` and `aman` that gives `r a i m y a a n`, so the hashtag is `raimyaan`.

When one name is shorter, it runs out first. Then Tanu simply adds **the rest of the longer name** at the end. For `dev` and `kavya`: `d k e a v v`, and then the rest of `kavya`, `ya`, so `dkeavvya`.

You get `t` couples, each as two words `a` and `b`. **For each couple, print the zigzag merge `a[0] b[0] a[1] b[1] ...`, followed by the rest of the longer word.** If both words have the same length, nothing is left after the pairs.

Write the function `zigzagMerge(a, b)`. It returns the merged word as a string. The program around it reads the words and prints what your function returns.

A word can have hundreds of thousands of letters. Build the answer with `+=` in C++ and with a `StringBuilder` in Java. Java `+=` on a String, and C++ `r = r + c`, copy the whole string each time, and that is far too slow for words this long.
