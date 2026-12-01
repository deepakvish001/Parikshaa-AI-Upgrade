Read the limits first, then look for these words. Each row is a tool from S3.

| Clue in the statement | Tool | Cost |
|---|---|---|
| n ≤ 20, or a tiny range of values | brute force over every case | 2^20 ≈ 10^6 |
| "YES or NO", "can we make all equal" | an invariant (parity, sum) or a direct construction | O(n) |
| "minimum or maximum after operations", "the most items within a budget" | sort, then a greedy rule you can prove | O(n log n) |
| many questions on the sum of a range | prefix sums | O(n + q) |
| "count the pairs", "seen before?" | a hash map of counts, or sort and 2 pointers | O(n) average |
| "the largest item, again and again" | a priority queue | O(log n) per step |
| "nearest value ≥ x" with inserts and deletes | `set` / `TreeSet`, `map` / `TreeMap` | O(log n) |
| a number with up to 10^5 digits | a string, digit by digit | O(length) |
| "after each move", few steps | simulate exactly | steps × cost per step |
| t tests, "the sum of n is at most 2·10^5" | about O(n) per test, fresh start | O(sum of n) |

Then check the speed: about 10^8 simple steps per second. For n = 2·10^5, O(n²) is 4·10^10 (too slow) and O(n log n) about 3.5·10^6 (fine).

> **Note:** A clue is a hint, not a proof. Test a greedy on 2 or 3 small cases before you trust it.
