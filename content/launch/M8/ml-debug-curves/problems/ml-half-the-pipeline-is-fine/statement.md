A model that corrects spelling became worse after its data pipeline was rewritten. Old and new pipeline both have `n` stages, 1 to `n`, one after the other. For a stage, somebody can compare what the two pipelines give out there. That takes an hour, so a tool does as few comparisons as it can.

**What is known.**

- The two pipelines read the same raw text; call that stage 0. The outputs of stage `n` differ.
- Once the outputs differ at some stage, they differ at every later one.
- Some stages write nothing that can be compared.

**What `blame(n, ask)` is meant to do.** `ask(stage)`, with a stage from 0 to `n`, returns one of three words: `"same"`, `"different"`, or `"skip"` when this stage cannot be compared. Return the pair `(good, bad)`:

- `good` is the **last** stage that can be compared and gives `"same"`; it is 0 when no such stage from 1 on exists.
- `bad` is the **first** stage that can be compared and gives `"different"`.

So every stage between the two answers `"skip"`, and the fault came in after `good` and not after `bad`. Stages 0 and `n` can always be compared.

**The limit.** Let $s$ be the number of stages that cannot be compared; the function is not told $s$. In one case at most

$$\lceil \log_2 n \rceil + s + 2$$

questions are allowed, repeated ones included ($\lceil \cdot \rceil$ rounds up). One more, and the program prints `Too many questions` and stops.

**What is seen.** For pipelines where every stage can be compared, the tool has always been right. On this one it blamed a stage near the end. A person looked at the outputs of a much earlier stage, and they were already different.

The program runs. **Find what is wrong and repair `blame`.** The rest of the program is right.
