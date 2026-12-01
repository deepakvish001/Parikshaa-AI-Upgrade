A hash map is a general tool, and it has a cost: hashing every key, extra memory for every entry, and in Java a boxed `Integer` object for every key and count. When the keys are small whole numbers, a plain array does the same job, faster and simpler:

| the keys are... | use |
|---|---|
| from 0 to about 10^6 | `int cnt[MAXV + 1]` in C++, `int[] cnt` in Java |
| small with negatives, say -10 to 45 | an array with an offset: `cnt[x + 10]` |
| lowercase letters | `int cnt[26]`, index `ch - 'a'` |
| up to 10^9 or 10^18, strings, tuples | a hash map |

An array also walks its keys **in sorted order** for free. A hash map has no order at all.

The program in this section counts marks from 0 to 100 in an array of 101, and the same marks in a map. Both say the mode is 72, 3 times. 85 also comes 3 times, and the tie rule picks the smaller mark. In the array that rule is free: the loop goes up and uses a strict `>`. In the map it must be written out, because the keys come in no order.

Then night temperatures from -10 to 45 at a Shimla weather station go into 56 slots with `tc[t + 10]`. The loop prints them already sorted: `-10x1 -4x3 0x1 2x2 13x1 45x1`.

When is the array wrong? When the range is too big for memory: 10^9 ints need 4 GB. Or when there are many test cases and you would clear a big array for each one. Then the map wins, because its size follows the number of different keys, not their range.

> **Note:** Contest habit: read the limits first. "Values up to 10^5" says array. "Values up to 10^9" says map, or sort the values and count runs.
