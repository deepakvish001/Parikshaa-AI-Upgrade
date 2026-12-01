The 4 worked examples sit in the sections they teach. Here they are side by side, so you can pick 1 to run again.

| example | section | question | what it shows |
|---|---|---|---|
| 1: scooter | the check function | the smallest range with at most k charging stops | a greedy check that charges as late as possible, `lo` = longest gap, the `F F F T T T` row, a slow scan as a check |
| 2: k-th root | range and overflow | the largest x with x^k ≤ N, N up to 10^18 | a last true on `[0, N]`, a capped power that never overflows, 60 probes |
| 3: water tanks | minimise the maximum | the shortest longest walk to k tanks | sort once, a tank d metres right of the first unserved house, a check against every split |
| 4: tea stalls | maximise the minimum | the largest smallest gap after closing at most k stalls, read from input | a last true, the plaza at the end, a brute force over every set of closings |

**How to use them.** Before you press Run, guess the output. For worked example 1, road 2 has points `0 12 30 37 55 68 90 101 120` and k = 3: guess the smallest range. The program says 35, with legs 0 to 30, 30 to 55, 55 to 90 and 90 to 120. For worked example 3 with k = 1, guess where the single tank goes: in the middle of 3 and 60, at 32, with a walk of 29.

**Change the input of worked example 4.** It reads T, then for each highway L, n and k and the n stall positions. Try k = 0: nothing can close, and the answer is the smallest gap as it is. Try k = n: every stall can close, and the answer is L. Try stalls that crowd 1 end of the road, such as `1 2 3 4` on a road of 100 with k = 2: the plaza at km 100 is far away, so the 2 closings go to the crowded end.

Every program prints a last line that compares its answers with a second, slower method. If you change a program and that line says `no`, the check or the range is wrong. Find which one before you read the code again.
