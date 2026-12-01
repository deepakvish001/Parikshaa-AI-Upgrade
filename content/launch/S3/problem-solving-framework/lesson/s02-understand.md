**Step 1** is to understand the problem: read the statement and say it back in your own words. Answer 4 questions first.

- **Input:** what comes in, and in what form?
- **Output:** what exactly must you print?
- **Constraints:** how big can each value be? Can it be 0, negative or repeated?
- **Sample:** does the sample output match your reading? Work it out by hand.

Here is the running example of this chapter.

**Even-sum pairs.** You get n integers a_1, ..., a_n. Count the pairs i < j where a_i + a_j is even. 1 ≤ n ≤ 2 · 10^5 and |a_i| ≤ 10^9.

Restated: "Take every 2 different positions, left before right, and count the pairs with an even total." Now the details stand out. A pair counts once. A number does not pair with itself. Values can be negative.

**Read the limits to pick the complexity.** About 10^8 simple steps run in 1 second:

| n up to | what fits in about 1 second |
|---|---|
| 10 to 12 | O(n!), all orders |
| 20 to 25 | O(2^n), all subsets |
| 500 | O(n³) |
| 5000 | O(n²) |
| 2 · 10^5 to 10^6 | O(n log n) or O(n) |
| 10^9 and more | O(log n) or O(1), a formula |

For n = 2 · 10^5, checking every pair is about 2 · 10^10 steps: far too slow. So the final method must be O(n) or O(n log n). The answer itself can reach n(n - 1)/2, about 2 · 10^10, which does not fit in a 32-bit `int`. The count needs 64 bits.

> **Note:** Write the restated problem and the target complexity as a comment at the top of your file. It takes 30 seconds.
