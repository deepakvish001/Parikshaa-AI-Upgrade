A long training job runs on many machines. When any one of them fails, the whole job falls back to its last save. You must decide how much to work between two saves.

The model of a run, all times in hours:

- The job is done in **pieces**. A piece is `x` hours of work and then `save` hours of saving. When both are over, the piece is safe for ever.
- While a piece runs, work or saving, the time until the next failure is random and exponential with mean `fail`. The chance to get through `s` hours is $e^{-s / \text{fail}}$. Past luck changes nothing.
- A failure throws away the piece that was running. Then `restart` hours pass, in which nothing can fail, and the same piece starts again from its beginning.

Let $E(x)$ be the expected hours, with all failures and restarts, until a piece with `x` hours of work is safe. The **slowdown** of `x` is $E(x) / x$.

**Write `plan_saves(work, fail, save, restart)`.** All four are 1-D float arrays of length `q`; position `i` describes job `i`. For every job return:

1. the gap `x > 0` with the smallest slowdown (any real number),
2. that smallest slowdown,
3. the best whole number `n ≥ 1` of **equal** pieces when the job has `work` hours of work in all: each piece has `work / n` hours of work and its own save, the last one too,
4. the expected hours of the whole job with that `n`.

If two numbers of pieces cost the same, take the smaller. Do not change the inputs.

The program around your function reads the jobs and prints the results.
