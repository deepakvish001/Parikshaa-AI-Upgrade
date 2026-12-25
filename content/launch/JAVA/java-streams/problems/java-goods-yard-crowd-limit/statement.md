A railway platform is empty in the morning. Then `n` changes happen one by one. A change `d` adds `d` people; a negative `d` means people leave. The count can never go below zero: if more would leave than are there, the count becomes `0`.

The platform is **crowded** when the count is **more than** `cap`. The guard stops watching at the first change after which it is crowded.

**Write the method `firstCrowded`.** `static long[] firstCrowded(int[] d, long cap)` returns two numbers: the number of that change (the first change is `1`), and the highest count seen up to and including it. If the platform never gets crowded, the first number is `-1` and the second is the highest count of the whole day.
