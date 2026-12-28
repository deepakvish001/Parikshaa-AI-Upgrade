A map office finds `n` heights $x$ from `n` readings $b$ by solving $A x = b$, where `A` is a square table. A reading is never perfect. When $b$ becomes $b + \Delta b$, the solution becomes $x + \Delta x$. With $\|v\| = \sqrt{v_1^2 + \dots + v_n^2}$ the two relative errors are

$$e_{in} = \frac{\|\Delta b\|}{\|b\|}, \qquad e_{out} = \frac{\|\Delta x\|}{\|x\|}$$

The **growth** is $e_{out} / e_{in}$. The **worst growth** of `A` is the largest growth over all $b$ and $\Delta b$ that are not 0.

The office keeps a log. Each line holds $e_{in}$ and $e_{out}$ of one solve with this `A`, but $b$ and $\Delta b$ were not kept. Some lines were typed wrong. A line is **possible** when some $b$ that is not 0 and some $\Delta b$ give exactly these two numbers. Note that a growth can be too large, and it can also be too small.

**Write `check_log(A, e_in, e_out)`.** `A` is an `(n, n)` float array, the other two are 1-D float arrays of `q` numbers. Return the worst growth, and an array of `q` True or False: is the line possible?

- Let $s_1$ and $s_n$ be the largest and the smallest singular value of `A`, the most and the least that `A` can stretch an arrow. `A` counts as **singular** when $s_n \le 10^{-10} \cdot s_1$. Then the worst growth is `np.inf` and every line counts as possible.
- When $e_{in} = 0$ and `A` is not singular, only $e_{out} = 0$ is possible.
- In the tests no growth is within 0.1 percent of a limit, and a table that is not singular has a worst growth of at most $10^6$.
- You may use `np.linalg.svd`. The roots of the eigenvalues of $A^\top A$ are not exact enough here: squaring the table loses a very small $s_n$.
