Decide whether the flown letters can come from the circuit, and from which checkpoint.

- A loop has `n` checkpoints `0` to `n - 1`. `plan` lists `L` (left), `R` (right) or `S` (straight) in flight order.
- `flown` has `n` letters. The cadet may have started at **any** checkpoint, and may have flown **the other way**: checkpoints in reverse order, with every left turned into right and right into left.

**Answer:**
- `F k` if flown forward from checkpoint `k`;
- `B k` if flown backward from checkpoint `k` (passing `k`, `k - 1`, `k - 2`, … round);
- `NO` if neither.

If forward works, give `F` with the smallest `k`. Only if forward never works, give `B` with the smallest `k`.

Write the function `matchCircuit(plan, flown)` (in Python and C: `match_circuit`) that returns this text.
