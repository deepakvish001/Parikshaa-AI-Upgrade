**Example 4: pairs with a property.** Count the pairs of different numbers from 1 to n whose sum is exactly s. This is the triangle loop plus one `if`: visit every pair once, and count the ones that pass the test. For n = 10 and s = 12 the pairs are (2, 10), (3, 9), (4, 8) and (5, 7), so it prints 4. (6, 6) is not counted, because the two numbers must be different, and `j = i + 1` never gives `i == j`.

All five examples of this chapter:

| Example | Section | Input | Output | What it teaches |
|---|---|---|---|---|
| 1 | outer and inner loop | `3 4` | the 3 by 4 grid | the inner loop runs fully each round |
| 2 | triangle range | `4` | 6 pairs, then `6` | `j = i + 1` gives each pair once |
| 3 | how much work | `5` | `25 15 10` | count the rounds with a counter |
| 4 | this section | `10 12` | `4` | pairs with a property |
| 5 | dry run (below) | `13` | `2 3` | leave both loops with a flag |

Run each one in the Studio. Then try small changes and predict first:

- In Example 2, change `j = i + 1` to `j = i`. Now the pairs (1, 1), (2, 2) and so on appear too, and the count for n = 4 becomes 10.
- In Example 1, move `cout << "\n";` into the inner loop. Every number now sits on its own line.
