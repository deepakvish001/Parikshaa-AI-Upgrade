Worked examples 1 to 3 are in the sections on C++ containers, priority queues and comparators. The 4th puts a heap to work.

**Worked example 4: the 3 highest scores in a stream.** Scores arrive 1 by 1; after each, print the 3rd highest so far. Re-sorting each time costs O(n log n) per score. Instead keep a **min-heap of size k** with the k highest scores seen; its top is exactly the k-th highest. For a new score s: if the heap has fewer than k values, push s; else if s beats the top, pop the top and push s; else ignore s.

| Score | Heap after it | 3rd highest |
|---|---|---|
| 40, 15, 70 | {15, 40, 70} | 15 |
| 55 | 15 out, {40, 55, 70} | 40 |
| 90 | 40 out, {55, 70, 90} | 55 |
| 10 | ignored | 55 |
| 65 | 55 out, {65, 70, 90} | 65 |

Each score costs O(log k): O(n log k) in all, with O(k) memory. To keep the **largest** values you use a **min**-heap, because the next one to throw away is the smallest kept.
