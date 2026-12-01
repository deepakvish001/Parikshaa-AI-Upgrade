**Example 5: an electricity bill in slabs.** The first 100 units cost 3 rupees each, the next 200 units (101 to 300) cost 5, and every unit after 300 costs 8. For 350 units, follow the slider: the first two rungs are false, so the `else` adds the three parts.

| Units | Rung that runs | Bill |
|---|---|---|
| 80 | `<= 100` | 80 × 3 = 240 |
| 100 | `<= 100` | 300 |
| 101 | `<= 300` | 300 + 1 × 5 = 305 |
| 300 | `<= 300` | 300 + 200 × 5 = 1300 |
| 350 | else | 1300 + 50 × 8 = 1700 |

The rows at 100, 101 and 300 are the edges. If the second rung were written `units < 300`, the value 300 would fall into the else and give 1300 + 0 × 8 = 1300 anyway, but 300 would be in the wrong band. Here the answer matches by luck; in other problems it will not.
