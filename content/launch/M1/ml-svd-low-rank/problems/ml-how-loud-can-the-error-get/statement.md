Find the worst error growth of $A x = b$, and check which logged error pairs are possible.

`A` is square. When $b$ becomes $b + \Delta b$, the solution becomes $x + \Delta x$. With $\|v\| = \sqrt{v_1^2 + \dots + v_n^2}$, the relative errors are

$$e_{in} = \frac{\|\Delta b\|}{\|b\|}, \qquad e_{out} = \frac{\|\Delta x\|}{\|x\|}$$

The **growth** is $e_{out} / e_{in}$. The **worst growth** of `A` is the largest growth over all $b$, $\Delta b$ that are not 0.

A log line holds $e_{in}$ and $e_{out}$ of one solve; $b$ and $\Delta b$ were not kept. A line is **possible** when some $b$ that is not 0 and some $\Delta b$ give exactly these two numbers. A growth can be too large, and also too small.

**Write `check_log(A, e_in, e_out)`.** `A` is an `(n, n)` float array, the other two are 1-D float arrays of `q` numbers.

**Return the worst growth, and an array of `q` True or False: is each line possible?**

- Let $s_1$, $s_n$ be the largest and smallest singular value of `A`. `A` is **singular** when $s_n \le 10^{-10} \cdot s_1$. Then the worst growth is `np.inf` and every line is possible.
- When $e_{in} = 0$ and `A` is not singular, only $e_{out} = 0$ is possible.
- In the tests no growth is within 0.1 percent of a limit, and a non-singular table has worst growth at most $10^6$.
- Use `np.linalg.svd` if you like. Roots of the eigenvalues of $A^\top A$ are not exact enough: squaring loses a very small $s_n$.
