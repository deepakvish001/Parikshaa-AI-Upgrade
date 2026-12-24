A store room has `m` aisles side by side, and each aisle has `n` shelves from top to bottom. Every shelf holds one jar with a **taste value**, which can be negative (a spoiled jar that must be taken anyway). A cook starts at the **top shelf of the first aisle** and must finish at the **bottom shelf of the last aisle**. In each aisle she walks **up or down** from the shelf where she entered to some shelf where she leaves, taking every jar on the way, both ends included. She may walk at most `k` shelves in one aisle (the leaving shelf is at most `k` away from the entering shelf). Then she steps right into the next aisle, on the same shelf. She never goes back to an aisle.

**Find the largest total taste value she can gather.** It is promised that `n - 1 ≤ k · m`, so the trip is always possible.

Write the function `bestGather(shelves, k)` (in Python and C: `best_gather`) that returns it.
