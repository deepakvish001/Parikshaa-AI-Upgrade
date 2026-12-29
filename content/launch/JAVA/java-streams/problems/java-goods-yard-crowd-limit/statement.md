Write `static long[] firstCrowded(int[] d, long cap)`. A platform starts empty, then `n` changes happen: `d` adds `d` people, a negative `d` means they leave. The count never goes below zero: if more would leave than are there, it becomes `0`.

The platform is **crowded** when the count is **more than** `cap`; the guard stops at the first change after which it is crowded.

Return two numbers: the number of that change (first is `1`), and the highest count seen up to and including it. If never crowded, the first number is `-1` and the second is the highest count of the whole day.
