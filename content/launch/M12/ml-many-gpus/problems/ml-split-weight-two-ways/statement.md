A block of a network is too wide for one **shed** (one machine). In one piece it would compute

$$Y = \max(0,\ X W_1 + b_1)\, W_2 + b_2$$

`X` has shape `(n, d)`, `W1` has shape `(d, f)`, `b1` has shape `(f,)`, `W2` has shape `(f, o)` and `b2` has shape `(o,)`. The `max` works on each number alone.

The `f` middle columns are dealt out in order to `k` sheds: shed 0 looks after the first `cuts[0]` of them, shed 1 after the next `cuts[1]`, and so on. A shed may get none. Of `W1`, `b1` and `W2` a shed holds **only the numbers that touch its own middle columns**. Every shed holds the whole `X`.

Each shed works alone and makes one table of shape `(n, o)`, its **part**. The parts of all sheds, added together, and then `b2` added to that sum, must give `Y`. `b2` is in no part. A shed with no middle column has a part full of zeros.

Then the belts run. The first shed that has a middle column is the **collector**.

1. Every other shed that has a middle column sends its whole part to the collector. Sheds without one send nothing.
2. The collector finishes `Y` and sends the whole of it to each of the other `k - 1` sheds.

**Write `split_block(X, W1, b1, W2, b2, cuts)`.** Return three things: the parts as one array of shape `(k, n, o)`, the table `Y`, and how many numbers travelled on the belts in all. Do not change the inputs.
