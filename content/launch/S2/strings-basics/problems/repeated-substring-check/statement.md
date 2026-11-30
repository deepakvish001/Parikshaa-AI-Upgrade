At a saree mill in Surat, every border design is stored as a word of small letters, one letter per thread colour, for example `abab`. The loom can save memory if a design is just a short **block** of colours woven again and again. `abab` is the block `ab` woven 2 times; `abcabcabc` is the block `abc` woven 3 times.

For a word `s` of length `n`, a block length `p` **works** when:

- `p` divides `n` (the block fits a whole number of times), and
- `s` is its first `p` characters written again and again. In other words, `s[i] == s[i % p]` for every index `i` from `0` to `n − 1`.

`p = n` always works: the whole word is one block, woven once.

You get `t` designs. **For each one, print the smallest block length `p` that works.**

Write the function `smallestBlock(s)`. It gets the word and returns `p`. The program around it reads the words and prints what your function returns.

A word with no shorter repeating block, such as `abc`, has the answer `n`. A word of one letter repeated, such as `zzz`, has the answer `1`.
