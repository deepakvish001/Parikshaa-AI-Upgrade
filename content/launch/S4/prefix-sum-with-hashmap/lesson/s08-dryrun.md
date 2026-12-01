Let us run the counting pass by hand. A sari shop in Surat notes its daily profit in thousands of rupees: `3 1 -1 1 3 -4 4`. **How many stretches of days have a total profit of exactly k = 4?**

Each row is 1 day: add x to `pre`, look up `need = pre - 4`, then add `pre` to the map.

| i | x | pre | need | found | count | map after the step |
|---|---|---|---|---|---|---|
| start | | 0 | | | 0 | 0:1 |
| 0 | 3 | 3 | -1 | 0 | 0 | 0:1 3:1 |
| 1 | 1 | 4 | 0 | 1 | 1 | 0:1 3:1 4:1 |
| 2 | -1 | 3 | -1 | 0 | 1 | 0:1 3:2 4:1 |
| 3 | 1 | 4 | 0 | 1 | 2 | 0:1 3:2 4:2 |
| 4 | 3 | 7 | 3 | 2 | 4 | 0:1 3:2 4:2 7:1 |
| 5 | -4 | 3 | -1 | 0 | 4 | 0:1 3:3 4:2 7:1 |
| 6 | 4 | 7 | 3 | 3 | 7 | 0:1 3:3 4:2 7:2 |

Step 1 is found only through the starting entry: indexes 0..1 total 4, and the stretch starts at index 0.

Step 4 finds 2 stretches at once. The prefix 3 was seen at index 0 and index 2, so indexes 1..4 and 3..4 both total 4.

At step 6 the prefix 3 has been seen 3 times, so 3 stretches end here: indexes 1..6, 3..6 and 6..6. The last one is the single day with profit 4.

The answer is 7. The window from section 2 would give 4 on this data and miss 3 stretches.

In the player, the map layer shows each prefix and how many times it was seen after the step. Before you press play, cover the found and count columns and fill them in yourself.
