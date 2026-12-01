It is Diwali season at Patel Roadways in Surat. The company is sending `n` parcels of sarees to Kolkata, and parcel `i` weighs `w_i` kg. It has `k` trucks for the trip. The toll and the fuel are paid per truck, so the manager, Hetal ben, wants **every truck to carry exactly the same total weight**. A parcel is never opened: each parcel goes whole into one truck.

**Can the parcels be packed into the `k` trucks so that all loads are equal? If yes, print `YES` and one packing. If not, print `NO`.**

Many packings may work, so we fix which one to print:

- Line the parcels up from heaviest to lightest. Parcels of equal weight keep their input order. The places in this line are positions `1, 2, ..., n`.
- Number the trucks by their first parcel in the line. Truck 1 holds position 1. Truck 2 holds the first position that is not in truck 1. Truck 3 holds the first position that is in neither, and so on.
- For each truck, write its positions in increasing order. Of all good packings, print the one whose list for truck 1 is **smallest in dictionary order**. If several packings share that truck 1, take the smallest list for truck 2 among them, then for truck 3, and so on.

This is exactly the first packing found by the search below, so you do not compare packings yourself.

Fill the trucks **one at a time**. Write two recursive functions:

- `openTruck(t)` starts truck `t` with the first free parcel of the line.
- `loadTruck(t, start, load)` adds parcels to truck `t`, which already carries `load`. It tries the positions from `start` on, in increasing order. A parcel is first tried **in** the truck, and only when that branch fails is it **left out**. When the truck is exactly full, it calls `openTruck(t + 1)`.

Prune at every step:

- Before the search, if `k` does not divide the total weight, the answer is `NO`. Otherwise every truck must carry `target = total / k`.
- If one parcel is heavier than `target`, the answer is `NO`.
- Never put a parcel into a truck that would pass `target`.
- When `k - 1` trucks are full, the free parcels weigh exactly `target`, so they form the last truck.
- **Equal weights:** if a parcel was tried at a step and failed, skip the other free parcels of the same weight at that step.
- **Bound:** if the load plus all free parcels from the current position on is still less than `target`, stop the step.
- **Fail fast:** if a parcel filled the truck exactly and the branch still failed, stop the step.

Write `packTrucks(w, k)` (in Python and C: `pack_trucks`) that runs the checks and the search, and returns the truck of every parcel, or nothing when there is no packing.

Print the trucks in the **input order** of the parcels: the first number is the truck of parcel 1.
