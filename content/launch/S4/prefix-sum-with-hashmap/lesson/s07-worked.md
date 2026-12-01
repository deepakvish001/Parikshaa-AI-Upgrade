Worked examples 1 to 3 are in sections 3 to 5. Here they stand side by side with **worked example 4**, which reads its input, so you can try your own.

| example | question | transform | map stores | the trap it shows |
|---|---|---|---|---|
| 1: tea stall profit | count total k | none | count | a window counts 1 instead of 7 |
| 2: mess ratings | longest average t | `a - t` | first index | the last index gives 3 instead of 7 |
| 3: rasgulla stock | count remainder r mod k | `pre mod k` | count | plain `%` counts 6 instead of 8 |
| 4: cricket results | count and longest lead d | W +1, L -1, D 0 | both | the longest stretch starts at match 1 |

**Worked example 4.** A cricket club in Ranchi keeps its results as a string: `LWWDLWWWLDLL`. **In how many stretches of matches did wins beat losses by exactly d = 2, and which such stretch is the longest?**

Turn W into +1, L into -1 and D into 0. The prefixes are `-1 0 1 1 0 1 2 3 2 2 1 0`. Now "wins minus losses is 2" is "total 2", and at each match we look up `pre - 2`.

One loop keeps 2 maps. `cnt` counts how often each prefix appeared, for the count. `first` keeps the first index of each prefix, for the longest. Both start with the empty prefix: `cnt[0] = 1` and `first[0] = -1`.

The program prints 16 stretches. The longest is matches 1..10, `LWWDLWWWLD`: 5 wins, 3 losses and 2 draws. At match 10 the prefix is 2, and `pre - 2 = 0` first appears as the empty prefix, at index -1. Without the starting entry, this stretch would be missed.

Try your own input: the first line has n and d, the second the n results. For `6 1` and `WDLWDL` it prints 6 stretches and the longest, matches 1..5. For `3 2` and `LLD` it prints 0 and "none".

> **Note:** `cnt` and `first` can live in 1 map of pairs. 2 maps are easier to read, and the cost is the same O(n).
