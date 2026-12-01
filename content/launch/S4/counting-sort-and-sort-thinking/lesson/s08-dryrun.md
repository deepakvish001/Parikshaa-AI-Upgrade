Let us run stable counting sort by hand. A Jaipur post office has 7 parcels, A to G, for the delivery zones 0 to 3: A 2, B 0, C 3, D 2, E 1, F 0, G 2. **Where does each parcel go?**

Step 1 counts the zones: `2 1 3 1`. Step 2 turns the counts into start places: zone 0 starts at 0, zone 1 at 0 + 2 = 2, zone 2 at 2 + 1 = 3, and zone 3 at 3 + 3 = 6. Step 3 places the parcels from left to right. Each one takes its zone's start place, and that start moves 1 to the right.

| parcel | zone | place | start after |
|---|---|---|---|
| A | 2 | 3 | 0 2 4 6 |
| B | 0 | 0 | 1 2 4 6 |
| C | 3 | 6 | 1 2 4 7 |
| D | 2 | 4 | 1 2 5 7 |
| E | 1 | 2 | 1 3 5 7 |
| F | 0 | 1 | 2 3 5 7 |
| G | 2 | 5 | 2 3 6 7 |

The result is `BFEADGC`. Look at zone 2: A, D and G arrived in that order, and they took places 3, 4 and 5, in the same order. That is stability, and it comes from 2 choices: the scan goes left to right, and each zone's block fills left to right.

Look at the last row too. After all 7 parcels, each start value is where the next zone begins: 2, 3, 6 and 7. A zone's start moved exactly as many times as the zone has parcels.

In the player, the bright cell in the parcels row is the parcel being placed, the bright cell in the start row is its zone, and the bright cell in the output row is where it landed. Before you press play, cover the last 2 columns of the table and fill them in yourself.
