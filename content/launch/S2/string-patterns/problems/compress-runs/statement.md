You get `t` patterns of small letters, like `ddddffs`. **For each pattern, print its compressed form.** Every **run** of the same letter next to each other becomes the letter followed by **how many times** it repeats: `ddddffs` becomes `d4f2s1`. A run of twelve `d` becomes `d12`, with both digits.

Write the function `compress(s)`. It gets one pattern and returns the compressed string. The program around it reads the patterns and prints what your function returns.

A run of length 1 is still written with its count: `w` becomes `w1`. So the compressed form can be **longer** than the pattern. The same letter can appear in more than one run, like `h` in `hhhyhh`, and each run is written separately: `h3y1h2`.
