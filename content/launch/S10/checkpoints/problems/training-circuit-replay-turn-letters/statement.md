A training circuit is a closed loop with `n` checkpoints. At each checkpoint the pilot turns left (`L`), turns right (`R`) or flies straight (`S`). The instructor's sheet `plan` lists these letters for checkpoints `0` to `n - 1`, in the order of flight.

The cadet's recorder gives `flown`, also `n` letters. She may have started at **any** checkpoint, and she may have flown the loop **the other way round**. The other way, the checkpoints come in reverse order, and every left turn becomes a right turn and every right turn a left turn.

**Decide how `flown` can come from `plan`.** Answer with:
- `F k` if she flew forward and started at checkpoint `k`;
- `B k` if she flew backward and started at checkpoint `k`, so she passed `k`, `k - 1`, `k - 2`, … going round;
- `NO` if neither is possible.

If forward works, answer `F` with the smallest `k`. Only if forward never works, answer `B` with the smallest `k`.

Write the function `matchCircuit(plan, flown)` (in Python and C: `match_circuit`) that returns this answer as text.
