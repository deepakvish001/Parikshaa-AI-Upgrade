Several hospitals use two models, A and B, to read X-rays. Each X-ray was read by only **one** of them, and nobody chose at random which one. For every X-ray we know `c` conditions (machine, body part, how blurred, ...), written as whole numbers. X-rays with the same values in **all** `c` conditions form one **group**.

Inside a group the two models had equally hard work. Between groups they did not. Write $n_g$ for the number of X-rays in group $g$, and $a_g$, $b_g$ for the share that A and B read rightly there. When a model read nothing in a group, its share there is **unknown**.

**Write `fair_gap(model, cond, right)`.** `model` holds 0 for A and 1 for B, `cond` is an `(n, c)` integer array, `right` holds 0 and 1. Return five numbers:

1. `raw`: right share of all of A's X-rays minus right share of all of B's.
2. `shared`: the share of the `n` X-rays that lie in groups where **both** models read something. Call these groups $S$.
3. `fair`: the gap when both models face the same mix of X-rays, namely all X-rays of $S$ (read by A or by B). It is 0 when $S$ is empty.

$$\text{fair} = \frac{\sum_{g \in S} n_g (a_g - b_g)}{\sum_{g \in S} n_g}$$

4. and 5. `low` and `high`: the smallest and the largest value the gap can have when both models face the mix of **all** `n` X-rays. A known share stays as it was seen; an unknown share may be anything from 0 to 1.

Both models read at least one X-ray. Do not change the inputs.
