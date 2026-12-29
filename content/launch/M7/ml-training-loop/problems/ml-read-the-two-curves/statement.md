From the training and validation loss of each epoch, name what went wrong and the epoch where it starts.

Epochs are numbered from 1 to $E$. $T_e$ is the training loss of epoch $e$, $V_e$ its validation loss. `wait` says how many epochs make a habit, `good` which training loss is low enough. Check the rules in order; **the first that fits is the answer**.

1. `blown`: some epoch has $T_e$ or $V_e$ equal to `nan` or `inf`, or has $T_e > 2 \cdot m$, where $m$ is the smallest training loss of all **earlier** epochs. Answer the first such epoch.
2. `leak`: take the longest unbroken stretch **ending at epoch $E$** in which every epoch has $V_e < 0.8 \cdot T_e$. It fits if it has at least `wait` epochs. Answer the first epoch of the stretch.
3. `overfit`: let $b$ be the epoch with the smallest $V$ (first on a tie). It fits if $E - b \ge$ `wait`, $V_E > 1.1 \cdot V_b$ and $T_E \lt T_b$. Answer $b + 1$.
4. If the smallest $T$ is **greater than** `good`, the model learned too little. Let $s$ be the first epoch such that no later epoch has $T < 0.99 \cdot T_s$ (the last epoch always is one). If $E - s \ge$ `wait` answer `stuck` and $s$, otherwise `short` and $E$.
5. `fine`: none of the above. Answer $b$ of rule 3.

**Write `read_run(train, valid, good, wait)`.** `train` and `valid` are 1-D float arrays of length $E$. **Return** the word and the epoch. Compare with the multiplications exactly as written. One or a few passes over the arrays must be enough.
