The statement never says "use a window". It gives clues. Learn to read them.

| Clue in the statement | Tool | Why it fits |
|---|---|---|
| Many questions "total from l to r" on a fixed array | prefix sums | each answer is 1 subtraction |
| Many updates "add c to every place from l to r", then the final array | difference array, then a prefix pass | each update is 2 writes |
| The same on a grid: rectangle totals or rectangle updates | 2D prefix or 2D difference | 4 corners |
| "Contiguous", "best total", values can be negative | Kadane | a negative run never helps the next one |
| Every block of exactly k in a row | fixed window | slide: add 1, remove 1 |
| Longest or shortest stretch with a rule, values not negative | variable window | the rule only breaks more as the window grows |
| Sorted data, pairs with a sum, or 2 sorted lists | two pointers | each step rules out 1 value for good |
| "In place", "O(1) extra memory", keep the order | write pointer, swaps, reversals | the array is its own scratch space |
| A grid walked in rings, turned, or searched by rows and columns | matrix patterns | boundaries and corners |

When 2 rows seem to fit, ask 3 questions:

1. **Can values be negative?** Then a sum window breaks. Use Kadane, or prefix sums.
2. **Is the data sorted, or can I sort it?** Then two pointers may work.
3. **Are there many queries or many updates?** Precompute once: a prefix or a difference array.

**Worked example 1: the Pushkar mela.** The mela runs for 10 days. 5 bookings each bring c visitors on every day from l to r. Then 4 questions ask "how many visitor-days from day x to day y?"

There are 2 clues. "Add c to every day from l to r" means a difference array. "Total from x to y", asked many times, means prefix sums. The brute force walks every booking day by day for every question: O(bookings × days) per question. The tools chain together. `diff[l] += c` and `diff[r + 1] -= c` take each booking in O(1). 1 prefix pass gives visitors per day, and a 2nd prefix pass answers each question with `pre[y] - pre[x - 1]`. The program checks every answer against the brute force.

> **Note:** `diff` has `n + 2` slots. A booking that ends on day 10 writes to `diff[11]`.
