A tutor draws a border between students who passed an exam (`1`) and students who failed (`-1`). A student is a row $x$ of whole numbers, such as hours of study and papers solved. Its place is fixed by the weights $w$, one for each number of the row, and one more number $b$: the border is every point with $w \cdot x + b = 0$. The side where $w \cdot x + b$ is positive is the pass side.

The **signed distance** of student $i$ says how far the student is from the border:

$$m_i = \frac{y_i\,(w \cdot x_i + b)}{\|w\|}, \qquad \|w\| = \sqrt{\sum_j w_j^2}$$

Here $x_i$ is the row of the student, $y_i$ is the label (`1` or `-1`) and $\|w\|$ is the length of $w$. The signed distance is positive on the correct side and negative on the wrong side. The **gap** of the border is the smallest $m_i$ of all students, so it is negative when somebody is on the wrong side.

The tutor may also slide the border without turning it: $w$ stays as it is and only $b$ changes, to any real number.

**Write `gap_of_the_line(X, y, w, b)`.** `X` has shape `(n, d)`, `y` has shape `(n,)`, `w` has shape `(d,)`; all are integer arrays and `b` is an integer. Return four things:

1. the gap of the given border;
2. the indices of **all** students whose signed distance equals the gap, rising, counted from 0;
3. the new $b$ that makes the gap as large as possible for this $w$;
4. that largest gap (it can still be negative).
