Plus and times alone can only build simple models. A neuron also bends its input, so our small engine needs three curved operations.

An `Entry` has a `value`, a `slope` (how fast the final result changes when this entry changes), its `parents` and a function `push`, which adds the entry's own slope, times the local derivative, into each parent's `slope`. `+` and `*` are ready in the starter.

**Finish these three methods of `Entry`**, each returning a new `Entry` with its `value`, `parents` and `push`:

- `a ** p`, where `p` is a plain number and not an entry: the value is $a^p$. Here $0^0 = 1$. A power 0 gives the constant 1, so its local derivative is 0 for every `a`, also for `a = 0`.
- `a.tanh()`: the value is $\tanh(a) = \frac{e^a - e^{-a}}{e^a + e^{-a}}$, a curve that runs from -1 to 1.
- `a.exp()`: the value is $e^a$.

The program around your class replays a **tape**, one operation a line, numbered from 0. It sets the slope of the last line to 1, calls every `push` once from the last line to the first, and prints the last value and the slopes of all leaves. Inputs can be far out: `tanh` may get 100000 and `exp` may get -2000, and nothing may crash there.
