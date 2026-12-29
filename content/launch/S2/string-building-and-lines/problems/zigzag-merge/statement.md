You get `t` couples, each as two words `a` and `b`. Merge each pair **zigzag**: a letter of `a`, then a letter of `b`, then `a`, then `b`. For `riya` and `aman` that gives `r a i m y a a n`, so `raimyaan`.

When one word is shorter, add **the rest of the longer word** at the end. For `dev` and `kavya` you get `d k e a v v` and then `ya`, so `dkeavvya`.

You get `t` couples, each as two words `a` and `b`. **For each couple, print the zigzag merge `a[0] b[0] a[1] b[1] ...`, followed by the rest of the longer word.** If both words have the same length, nothing is left after the pairs.

Write the function `zigzagMerge(a, b)`. It returns the merged word as a string. The program around it reads the words and prints what your function returns.

A word can have hundreds of thousands of letters. Build the answer with `+=` in C++ and with a `StringBuilder` in Java. Java `+=` on a String, and C++ `r = r + c`, copy the whole string each time, and that is far too slow for words this long.
