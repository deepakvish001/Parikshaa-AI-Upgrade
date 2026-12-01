Many questions do not ask for "total k" at first sight. A small change to each value turns them into it. Change the values, keep the pass.

- **As many 0s as 1s.** Write each 0 as -1 and each 1 as +1. Equal counts means total 0. The same works for B and G in a queue, vowels and consonants, or wins and losses.
- **Wins beat losses by exactly d.** W = +1, L = -1, D = 0, and look for total d.
- **Average exactly t.** Use `a[i] - t`, as in worked example 2.
- **Total divisible by k.** 2 prefixes with the same remainder mod k differ by a multiple of k. So the key is `pre mod k`, and you look up the same remainder.
- **Total leaves remainder r mod k.** Look up `(pre - r) mod k`.
- **Odd total.** That is remainder 1 mod 2. Or keep only the parity of the prefix, 0 or 1.
- **XOR equals x.** Use the prefix XOR: since XOR undoes itself, look up `pre ^ x`.

**The remainder trap.** In C++ and Java, `%` keeps the sign of the left side: `-3 % 5` is `-3`, not 2. Prefixes are often negative, and so is `key - r`. The keys then split into 2 sets that never meet. The safe remainder is `((pre % k) + k) % k` in C++ and `Math.floorMod(pre, k)` in Java. Both always give 0 to k - 1.

**Worked example 3.** A sweet shop in Kolkata packs rasgullas in boxes of k = 5. Each day it notes the change in its stock: `4 -7 3 -6 8 2 -1 -4`. **In how many stretches of days does the total change leave exactly r = 2 over?** A total of -3 counts too, because -3 = 5·(-1) + 2.

The prefixes are `4 -3 0 -6 2 4 3 -1`, and their safe remainders are `4 2 0 4 2 4 3 4`. At each day the pass looks up `(key - 2) mod 5`. With the safe remainder, it counts 8, and the brute force agrees. With plain `%` it counts 6: for example, at the prefix 0 it looks for -2 instead of 3.

The same program counts the stretches of 100000 days of 5 rasgullas each with r = 0: every stretch, 5000050000 of them. That needs a 64-bit count.

> **Note:** When k is small, an array of k counts can replace the map. When k is up to 10^9, keep the map.
