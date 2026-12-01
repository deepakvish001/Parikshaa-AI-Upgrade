Let us run a "longest" window by hand. Ganesh is a dabbawala in Mumbai. His route has 8 stops in a row, each with a crate of tiffins: `2 3 1 5 1 1 2 4` kg. His cart takes at most S = 8 kg. What is the longest run of stops side by side he can cover in one trip?

| r | in | out | window (stops) | sum | best |
|---|---|---|---|---|---|
| 0 | 2 | - | 1-1 | 2 | 1 |
| 1 | 3 | - | 1-2 | 5 | 2 |
| 2 | 1 | - | 1-3 | 6 | 3 |
| 3 | 5 | 2, 3 | 3-4 | 6 | 3 |
| 4 | 1 | - | 3-5 | 7 | 3 |
| 5 | 1 | - | 3-6 | 8 | 4 |
| 6 | 2 | 1, 5 | 5-7 | 4 | 4 |
| 7 | 4 | - | 5-8 | 8 | 4 |

Watch step 3. The 5 kg crate pushes the sum to 11. After the 2 goes, the sum is 9, still above 8. The `while` removes the 3 as well, and the sum is 6.

At step 5, the sum is exactly 8. The rule is "at most 8", so the window is good, and `best` becomes 4. At step 7, stops 5-8 also make 4. It ties, but the program uses `>`, so stops 3 to 6 stay the answer.

In the player, the faded crates are outside the window, and the bright one has just come in. Before you press play, cover the "best" column and fill it in yourself.
