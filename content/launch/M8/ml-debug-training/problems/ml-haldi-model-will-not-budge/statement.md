**Find the bug** in a linear model trained on small photos.

Each photo is a row of `d` grey values, whole numbers from 0 (black) to 255 (white), with a grade $y$. The model has one weight per pixel, $w$, and a bias $b$. The weights start from whole numbers.

**`train(X, y, w, b, lr, beta, steps)` should:**

- bring each grey value $g$ between $-1$ and $1$:

$$x = \frac{g - 128}{128}$$

- start with speed 0 for every weight ($v$) and the bias ($u$);
- in each of `steps` steps, on all $n$ photos, take errors $e_i = x_i \cdot w + b - y_i$ and note the loss $L = \frac{1}{n} \sum_i e_i^2$;
- then, with learning rate $lr$ and momentum $\beta$ (`beta`):

$$v \leftarrow \beta v - lr \cdot \frac{2}{n} \sum_{i} e_i x_i \qquad u \leftarrow \beta u - lr \cdot \frac{2}{n} \sum_{i} e_i$$

$$w \leftarrow w + v \qquad b \leftarrow b + u$$

Return the final `w`, `b` and the noted losses. Do not change the inputs.

`main` is right and stays as it is. It passes photos as `uint8`, starting weights as `int64`, and everything else as floats.

**What people see.** The weights often end where they started; only the bias learns. With a big learning rate the weights jump but the grades are odd. Photos with dark pixels are graded as if brighter than white paper.

**Find what is wrong and repair `train`.** Repairing one place may not be enough.
