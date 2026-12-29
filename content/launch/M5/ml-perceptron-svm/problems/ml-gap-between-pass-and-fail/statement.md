Measure the margin of a given linear border between passed (`1`) and failed (`-1`) students, and slide it to make the margin largest.

The border is every point with $w \cdot x + b = 0$; the positive side is the pass side. The **signed distance** of student $i$ is

$$m_i = \frac{y_i\,(w \cdot x_i + b)}{\|w\|}, \qquad \|w\| = \sqrt{\sum_j w_j^2}$$

Here $x_i$ is the student's row, $y_i$ the label and $\|w\|$ the length of $w$. It is positive on the correct side and negative on the wrong side. The **gap** of the border is the smallest $m_i$ of all students, so it is negative when somebody is on the wrong side.

You may also slide the border without turning it: $w$ stays and only $b$ changes, to any real number.

**Write `gap_of_the_line(X, y, w, b)`.** `X` has shape `(n, d)`, `y` shape `(n,)`, `w` shape `(d,)`; all integer arrays, and `b` is an integer. **Return four things:**

1. the gap of the given border;
2. the indices of **all** students whose signed distance equals the gap, rising, from 0;
3. the new $b$ that makes the gap as large as possible for this $w$;
4. that largest gap (it can still be negative).
