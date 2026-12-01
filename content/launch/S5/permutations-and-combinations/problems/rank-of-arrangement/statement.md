Kavita works at the reservation office of Itarsi Junction. Every special coach gets a code made of **different** letters, and the office keeps a register for each set of letters: all the arrangements of those letters, written once each in **dictionary order** and numbered from 1. For the letters `a b c` the register reads `1: abc`, `2: acb`, `3: bac`, `4: bca`, `5: cab`, `6: cba`.

The registers are far too long to print. With 20 letters there are `20! = 2432902008176640000` lines. When a coach arrives, Kavita only has its code and needs its line number.

**For each code, print its position in the dictionary-order list of all arrangements of its letters, counting from 1.**

- The sorted word is always at position 1, and the letters in decreasing order are at position `n!`.
- This is the exact opposite of finding the `k`-th arrangement: there we had `k` and wanted the word; here we have the word and want `k`.

Write a recursive function `rankOf(word, from, fact)` (in Python: `rank_of(word, fact)`, working on the slice that is left; in C: `rank_of(w, m)`) where `fact[m] = m!`:

- the base case is an empty rest of the word: return 1;
- otherwise count the letters after the first one that are **smaller** than it. Each of them could have been in the first seat, and each starts a block of `(m − 1)!` words that come before this word. Add the rank of the rest of the word.

The answer can be as large as `20!`, so it needs a 64-bit integer.
