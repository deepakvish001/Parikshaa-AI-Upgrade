Two models each read different X-rays, and some groups are harder than others. Find the raw gap and a fair gap between them.

**Write `fair_gap(model, cond, right)`.** `model`: 0 for A, 1 for B. `cond`: integer `(n, c)` conditions (machine, body part, ...). `right`: 0 or 1. X-rays with the same values in **all** `c` conditions form a **group**. Nobody chose the model at random.

In group $g$, $n_g$ is the number of X-rays, $a_g$, $b_g$ the share A and B read rightly; a model that read nothing there has an **unknown** share.

**Return five numbers:**

1. `raw`: right share of all A's X-rays minus that of B's.
2. `shared`: share of the `n` X-rays in groups where **both** read something (groups $S$).
3. `fair`: the gap when both face the mix of all X-rays of $S$; 0 if $S$ is empty:

$$\text{fair} = \frac{\sum_{g \in S} n_g (a_g - b_g)}{\sum_{g \in S} n_g}$$

4. `low` and 5. `high`: smallest and largest gap when both face the mix of **all** `n` X-rays; known shares stay, unknown ones may be anything from 0 to 1.

Both models read at least one X-ray. Do not change the inputs.
