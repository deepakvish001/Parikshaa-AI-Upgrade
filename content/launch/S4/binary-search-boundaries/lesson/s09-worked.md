The 4 worked examples sit in the sections they teach, next to the predicate program. Here they are side by side, so you can pick 1 to run again.

| example | section | question | what it shows |
|---|---|---|---|
| 1: Pune bakery | first and last occurrence | first, last and count of a minute; orders in a window | `firstTrue` and `lastTrue` as functions, count 0 with no special case, `lower_bound`, `upper_bound`, `partition_point` |
| 2: gate passes | rotated array, repeats | search in a rotated roll; repeats | the sorted half, the turn as a first true, the repeat fix and its O(n) worst case |
| 3: ghat road | peaks and bitonic | the top of a road; a peak in zigzag temperatures | peak as a first true, default n − 1, why it works on any array |
| 4: 2 sections | partition binary search | the median of 2 sorted lists, read from input | the split (i, j), the predicate `B[j - 1] <= A[i]`, odd and even totals |
| predicate program | predicate thinking | the first minute with k buses | a search on minutes up to 10^18 with `long`, and `partition_point` |

**How to use them.** Before you press Run, guess the output. For worked example 1, write the first and last index of 47 yourself: 11 and 13. For worked example 2, predict how many probes the one-pass search needs for 61; the program says 3. For worked example 3, guess which peak of the temperatures the search finds; it is the 31 at index 7, not the first peak, 21.

**Change the input of worked example 4.** It reads n and A, then m and B. Try `0`, an empty line, then `3` and `5 9 11`: with A empty, the search runs on a range of 1 value of i, and the median is 9. Try 2 lists of equal values, such as `100 100 100` and `100 100 101`: the median is 100, because the 2 middle values are both 100. Try lists where all of A is smaller than all of B: the split takes all of A or none of it, and the defaults at the ends of the range do their job.

Each program prints a line that checks its own answers with a second, slower method. If you change a program and that line says `no`, you broke an invariant. Find which one before you look at the code again.
