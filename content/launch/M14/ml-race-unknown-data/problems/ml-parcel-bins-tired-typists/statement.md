**Name the right bin (`0`, `1` or `2`) for new parcels**, learning from old parcels whose typed bins are often wrong.

**Write `sort_parcels(old, typed, new)`.** `old` `(n, d)` floats, `typed` `n` typed bins, `new` `(q, d)`. Return `q` whole numbers from 0 to 2. Do not change the inputs. You design the model.

About the data:

- Each bin is **one heap** in the measurements. Heaps overlap a little, all have the same shape and about as many parcels.
- Measurements have different units, and some move together.
- **About one typed bin in three is wrong**, unevenly: some bins suffer much more than others. Which and how much is unrecorded.
- New parcels are judged against the **right** bin, not the typed one.
- Voting of the nearest old parcels stayed near 70 percent, even with many more parcels.

Over all new parcels of a file:

$$\text{score} = \frac{\#\{\text{new parcels with the right bin}\}}{\#\{\text{new parcels}\}}$$

You pass when $\text{score} \ge 0.84$.
