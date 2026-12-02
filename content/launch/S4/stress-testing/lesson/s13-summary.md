- **Samples explain, hidden tests break.** When the samples pass and the verdict is WA, the hidden test is usually small: n = 1, repeats, negatives, a tie, the answer at the end.
- **3 files:** a brute that is obviously right, your fast solution unchanged, and a generator that makes 1 small valid input from a seed.
- **Seeds:** C++ `mt19937 rng(seed)` with `uniform_int_distribution<int>(lo, hi)` (both ends included); not `rand()`, whose `RAND_MAX` can be 32767. Java `new Random(seed)` with `lo + nextInt(hi - lo + 1)`.
- **The compare loop:** a shell loop with the loop number as the seed and `cmp -s`, stopping at the first mismatch; or the loop inside 1 file, under `#ifdef LOCAL` in C++ and behind `java Main stress` in Java.
- **Shrink:** small ranges first, then n = 1, 2, 3, ... until it fails; or delete numbers from 1 failing test while it still fails.
- **Read the failing test:** the right answer by hand, the fast answer, the first step where the state goes wrong; after the fix, the same seed, then new seeds.
- **A mismatch on invalid input** is a bug in the generator.
- **No mismatch is not a proof.** Small random tests miss overflow, slowness and rare patterns; add 1 test at the limits and a reason why the idea works.
- **Studio's stress mode is planned, not built.** Today the local way is the way.

The revision card below holds the same points in short form. Come back to it before the 10 problems of this chapter: in each one, the tempting fast idea passes the samples, and your stress test is how you catch it.
