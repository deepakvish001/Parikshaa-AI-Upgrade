All arrangements of a word's **different** letters are listed once in **dictionary order**, numbered from 1. For `a b c`: `1: abc`, `2: acb`, `3: bac`, `4: bca`, `5: cab`, `6: cba`.

**For each word, print its position in that list.** The sorted word is at position 1, and the letters in decreasing order at position `n!`. With 20 letters there are `20! = 2432902008176640000` lines, too many to print. This is the opposite of finding the `k`-th arrangement.

Write a recursive function `rankOf(word, from, fact)` (in Python: `rank_of(word, fact)`, on the slice that is left; in C: `rank_of(w, m)`) where `fact[m] = m!`:

- if the rest of the word is empty, return 1;
- otherwise count the letters after the first one that are **smaller** than it. Each could have been first, and each starts a block of `(m − 1)!` words that come before this one. Add the rank of the rest of the word.

The answer can be as large as `20!`, so it needs a 64-bit integer.
