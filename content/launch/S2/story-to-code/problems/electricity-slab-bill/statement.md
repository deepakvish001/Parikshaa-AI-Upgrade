You get the units used by every meter. **Print the bill of every meter.** The units are charged in **slabs**:

- the **first 100 units** cost **3 rupees** each;
- the **next 200 units** (unit 101 to unit 300) cost **5 rupees** each;
- **every unit after 300** costs **8 rupees**;
- on top of that, every meter pays a **fixed charge of 50 rupees**.

Each rate is only for the units **inside its own slab**. So 180 units cost `3 × 100 + 5 × 80 + 50 = 750`, not `5 × 180 + 50`.

Write two functions:

- `billFor(u)` returns the bill for one meter that shows `u` units;
- `allBills(units)` gets the array of readings and returns a new array with the bill of each meter, in the same order. It should use `billFor`.

The program around them reads the input and prints the array `allBills` returns, on one line with single spaces.

A meter can show 0 units; it still pays the fixed 50. A big factory can show up to `10^9` units, so a bill can reach about `8 · 10^9`, which does not fit in a 32-bit `int`.
