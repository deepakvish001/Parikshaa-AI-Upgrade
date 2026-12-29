Spend `C` training flops on model size `N` and data `D` so that the loss is smallest. Training costs about

$$C = 6 \cdot N \cdot D$$

so more of one means less of the other. The final loss follows

$$L(N, D) = E + \frac{A}{N^{\alpha}} + \frac{B}{D^{\beta}}$$

$E$ is the floor no model can beat, $A$ and $\alpha$ say how fast size helps, $B$ and $\beta$ how fast data helps.

**Write `split_budget(E, A, alpha, B, beta, C, sizes)`.** It spends the whole budget and returns five things:

1. `best_n`: the size $N$ with the smallest loss,
2. `best_d`: the tokens $D$ that the budget then pays for,
3. `loss`: the loss $L$ at that point,
4. `grow`: how many times larger the best size becomes when the budget becomes 10 times larger,
5. `extra`: an array. For every size $M$ in `sizes`, how much higher the loss is than the smallest one if we train size $M$ and the **same budget** pays for its tokens.

Treat $N$ and $D$ as real numbers; do not round them. Work out the formula by hand first: no search is needed.

The program around your function reads the cases and prints the results.
