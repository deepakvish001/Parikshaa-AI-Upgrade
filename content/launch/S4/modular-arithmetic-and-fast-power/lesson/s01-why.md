You have used `%` since stage S1. In S1 you multiplied in a loop and took `% m` after each step. In S2 you wrote fast power by recursion, `powMod(b, e, m)`, which halves e on every call. Keep both. This chapter takes them to the S4 level: the rules that make every step safe, the iterative loop and the invariant that proves it, division through an inverse, and exponents and moduli up to 10^18.

**Why answers come "modulo 10^9+7".** Counting answers grow very fast. There are 26^20 passwords of 20 lowercase letters, about 2 · 10^28. There are 30! ways to line up 30 people, about 2.65 · 10^32. Neither fits in 64 bits, whose limit is about 9.2 · 10^18. A problem setter has 3 choices. Ask for big integers: slow, and unfair between languages. Ask for an approximate answer: hard to check. Or ask for the **remainder** after dividing by a fixed number M. The 3rd is the standard. The remainder is small and exact, and a wrong program almost never matches it by luck.

So the task changes from "compute X" to "compute X mod M **without ever holding X**". X may have 30 digits, and you never see them. You keep every value between 0 and M − 1, and you make sure every step gives the same remainder that the true value would give. The rules in the next section promise exactly that.

Here is the map of the chapter:

| tool | what it does | cost |
|---|---|---|
| `+`, `-`, `*` with `% MOD` after each | keeps every value in 0..M − 1 | O(1) per step |
| `(x % MOD + MOD) % MOD` | turns a negative remainder into 0..M − 1 | O(1) |
| binary exponentiation | a^b mod m | O(log b) multiplications |
| `__int128` or double-and-add | a · b mod m for m up to 10^18 | O(1) or O(log b) |
| matrix power | the n-th term of a linear recurrence, n up to 10^18 | k^3 · log n for a k × k matrix |
| Fermat inverse a^(M − 2) | division by a, for a prime M | O(log M) |
| factorials and inverse factorials | C(n, r) mod M for many queries | O(n) once, then O(1) per query |

What is not here: the extended Euclid algorithm, the Chinese remainder theorem and Lucas' theorem come in a later stage. They handle a modulus that is not prime, and n bigger than M.
