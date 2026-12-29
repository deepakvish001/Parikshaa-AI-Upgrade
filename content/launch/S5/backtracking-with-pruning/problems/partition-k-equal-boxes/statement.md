Pack `n` parcels into `k` trucks so that every truck carries the same total weight.

Parcel `i` weighs `w_i` kg, and each goes whole into one truck. **If possible, print `YES` and the packing below; if not, print `NO`.**

Which packing to print:

- Line the parcels up heaviest to lightest; equal weights keep input order. Places are positions `1, 2, ..., n`.
- Number trucks by their first parcel in the line: truck 1 holds position 1, truck 2 the first position not in truck 1, truck 3 the first in neither, and so on.
- With each truck's positions in increasing order, print the good packing whose truck 1 list is **smallest in dictionary order**; on ties, the smallest truck 2 list, then truck 3, and so on.

This is the first packing found by the search below.

Fill trucks **one at a time**:

- `openTruck(t)` starts truck `t` with the first free parcel of the line.
- `loadTruck(t, start, load)` adds to truck `t`, which carries `load`. Try positions from `start` on, increasing: first **in** the truck, and only if that fails **left out**. When exactly full, call `openTruck(t + 1)`.

Prune:

- If `k` does not divide the total, answer `NO`; else `target = total / k`.
- A parcel heavier than `target` gives `NO`.
- Never pass `target` in a truck.
- When `k - 1` trucks are full, the free parcels form the last one.
- **Equal weights:** after a parcel fails at a step, skip other free parcels of that weight at that step.
- **Bound:** if load plus all free parcels from here on is below `target`, stop the step.
- **Fail fast:** if a parcel filled the truck exactly and the branch failed, stop the step.

Write `packTrucks(w, k)` (in Python and C: `pack_trucks`) that returns the truck of every parcel, or nothing. Print the trucks in the **input order** of the parcels.
