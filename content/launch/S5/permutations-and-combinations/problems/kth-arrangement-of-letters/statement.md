All arrangements of a set of **different** letters are listed once in **dictionary order**, numbered from 1. For `a b c`: `1: abc`, `2: acb`, `3: bac`, `4: bca`, `5: cab`, `6: cba`. With 20 letters there are `20! = 2432902008176640000` of them.

**For each word and number `k`, print the `k`-th arrangement of the word's letters.** The order of letters in the given word does not matter. `k` is between 1 and `n!`, where `n` is the number of letters.

Write a recursive function `kthArrangement(pool, k, fact)` (in Python and C: `kth_arrangement`) where `pool` holds the unused letters, **sorted**, and `fact[m] = m!`:

- if the pool is empty, return the empty word;
- otherwise, with `m` letters in the pool, each possible first letter starts a block of `(m − 1)!` words. Find the block that holds word `k`, take its letter, and solve the same for the other letters.

`k` can be as large as `20!`, so it needs a 64-bit integer.
