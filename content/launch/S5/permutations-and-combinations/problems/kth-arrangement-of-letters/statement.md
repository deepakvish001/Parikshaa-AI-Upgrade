The boys' hostel in Pune gives every locker a secret code. Warden Joseph sir picks a set of **different** letters, and the codes are all the arrangements of those letters. He keeps a code book: every arrangement written once, in **dictionary order**, and numbered from 1. For the letters `a b c`, the book reads `1: abc`, `2: acb`, `3: bac`, `4: bca`, `5: cab`, `6: cba`.

The books are long. With 20 letters there are `20! = 2432902008176640000` codes, so nobody can write them out. Students come with a word and a number `k` and ask: "what is code number `k` for these letters?"

**For each question, print the `k`-th arrangement of the letters of the word, in dictionary order, counting from 1.**

- The order of the letters in the given word does not matter: only the set of letters does.
- `k` is always between 1 and `n!`, where `n` is the number of letters.

Write a recursive function `kthArrangement(pool, k, fact)` (in Python and C: `kth_arrangement`) where `pool` holds the letters still unused, **sorted**, and `fact[m] = m!`:

- the base case is an empty pool: return the empty word;
- otherwise, with `m` letters in the pool, each possible first letter starts a block of `(m − 1)!` codes. Find the block that holds code `k`, take its letter, and solve the same question for the other letters.

`k` can be as large as `20!`, so it needs a 64-bit integer.
