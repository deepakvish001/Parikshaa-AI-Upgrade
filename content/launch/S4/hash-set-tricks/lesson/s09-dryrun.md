Let us run the longest-run pass by hand. A bank in Mysuru hands out token numbers, and the printer gave out token 2 twice: `6 2 9 3 7 2 10 4`. **What is the longest run of consecutive tokens?**

The set is {2, 3, 4, 6, 7, 9, 10}. The loop goes over the tokens in input order. For each x, it asks: is `x - 1` in the set? If yes, x is not a start, so skip. If x is a start that was already walked, skip. Otherwise walk up.

| i | x | `x - 1` in the set? | action | run | best |
|---|---|---|---|---|---|
| 0 | 6 | 5: no | start, walk 6, 7 | 6..7 | 2 |
| 1 | 2 | 1: no | start, walk 2, 3, 4 | 2..4 | 3 |
| 2 | 9 | 8: no | start, walk 9, 10 | 9..10 | 3 |
| 3 | 3 | 2: yes | skip | | 3 |
| 4 | 7 | 6: yes | skip | | 3 |
| 5 | 2 | 1: no | already walked, skip | | 3 |
| 6 | 10 | 9: yes | skip | | 3 |
| 7 | 4 | 3: yes | skip | | 3 |

Look at step 5. The token 2 is a start again, because 1 is not in the set. Without the `started` set, the program would walk 2, 3, 4 a second time. On 1 repeat that costs 2 extra steps; on 10^5 repeats of a start with a long run, it costs billions.

The walks visit 2 + 3 + 2 = 7 values, 1 per distinct token. Every other step is 1 set lookup. The answer is 3.

In the player, the set layer shows the 7 distinct tokens in sorted order, and ticks the ones a walk has covered. Before you press play, cover the action and best columns and fill them in yourself.
