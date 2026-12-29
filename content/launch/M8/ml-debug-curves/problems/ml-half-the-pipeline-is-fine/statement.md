**Find the bug** in a binary search for the pipeline stage where two pipelines first differ.

An old and a new pipeline both have `n` stages, 1 to `n`. Both read the same raw text (stage 0), and the outputs of stage `n` differ. Once outputs differ at some stage, they differ at every later one. Some stages write nothing that can be compared. Each comparison takes an hour.

**`blame(n, ask)` should work like this.** `ask(stage)`, with a stage from 0 to `n`, returns `"same"`, `"different"`, or `"skip"` (cannot be compared). Return `(good, bad)`:

- `good` is the **last** comparable stage that gives `"same"`; 0 when no such stage from 1 on exists.
- `bad` is the **first** comparable stage that gives `"different"`.

So every stage between the two answers `"skip"`. Stages 0 and `n` can always be compared.

**The limit.** With $s$ stages that cannot be compared (the function is not told $s$), one case allows at most

$$\lceil \log_2 n \rceil + s + 2$$

questions, repeats included ($\lceil \cdot \rceil$ rounds up). One more, and the program prints `Too many questions` and stops.

**What is seen.** When every stage can be compared, the tool is always right. On one pipeline it blamed a stage near the end, but a much earlier stage already differed.

**Find what is wrong and repair `blame`.** The rest of the program is right.
