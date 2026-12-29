You get `t` codes, one per line. A code is a letter followed by how many times it repeats: `r3g2b1` means `r` 3 times, then `g` 2 times, then `b` once: `rrrggb`. A number can have **two digits**: `k12` means 12 copies of `k`. **For each code, print the full string.**

Write the function `expandWord(s)`. It gets one code and returns the bead string. The program around it reads the codes and prints what your function returns.

Every number is from 1 to 99, so it has 1 or 2 digits, and it never starts with 0. The same letter can come in two pairs in a row: `z9z9` gives 18 letters `z`. The bead string of a code is never longer than 2000 letters.
