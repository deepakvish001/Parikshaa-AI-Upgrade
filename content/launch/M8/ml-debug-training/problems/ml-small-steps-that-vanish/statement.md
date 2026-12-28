A lab grades haldi powder from small photos. Each photo is a row of `d` grey values, whole numbers from 0 (black) to 255 (white), and its grade $y$ was given by an expert. A junior engineer wrote the training, and you review it.

The model has one weight per pixel, $w$, and a bias $b$. The weights start from whole numbers. This is what `train(X, y, w, b, lr, beta, steps)` **should** do:

- Bring each grey value $g$ to a number between $-1$ and $1$:

$$x = \frac{g - 128}{128}$$

- Start with a speed of 0 for every weight ($v$) and for the bias ($u$).
- In each of the `steps` steps, with all $n$ photos, take the errors $e_i = x_i \cdot w + b - y_i$ and note the loss $L = \frac{1}{n} \sum_i e_i^2$.
- Then change the speeds, where $lr$ is the learning rate and $\beta$ (`beta`) is the momentum, and after them the parameters:

$$v \leftarrow \beta v - lr \cdot \frac{2}{n} \sum_{i} e_i x_i \qquad u \leftarrow \beta u - lr \cdot \frac{2}{n} \sum_{i} e_i$$

$$w \leftarrow w + v \qquad b \leftarrow b + u$$

All of this is ordinary arithmetic with real numbers. Return the final `w`, the final `b` and the list of noted losses. Do not change the inputs.

`main` is right and stays as it is. It hands over the photos as they come from the camera's file (`uint8`), the starting weights as whole numbers (`int64`), and everything else as floats.

**What people see.** The weights often end exactly where they started; only the bias learns. With a big learning rate the weights do jump, but the grades are odd. Worst are photos with dark pixels: they are graded as if they were brighter than white paper.

The program runs. **Find what is wrong and repair `train`.** Repairing one place may not be enough.
