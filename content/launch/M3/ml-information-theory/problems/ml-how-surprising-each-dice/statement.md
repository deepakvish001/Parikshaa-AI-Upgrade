Meera's old board game has an odd die: some faces come up often, some hardly ever. She throws it many times and counts each face. A face with count $c_i$ out of $N$ throws has the **share** $p_i = c_i / N$.

Seeing a common face tells you little. Seeing a rare one is news. We measure this **surprise** in **bits**, with a logarithm to base 2:

$$s_i = \log_2 \frac{1}{p_i}$$

A face with share $1/2$ has surprise 1 bit, share $1/4$ has 2 bits, and a face that always comes has 0 bits. The **average surprise of one throw** counts every face by its share:

$$H = \sum_{i:\ p_i > 0} p_i \cdot s_i$$

**Write `face_surprise(counts)`.** `counts` is a 1-D array of whole numbers. Return two things: a float array with the surprise of every face, and the number $H$. A face that never came has no surprise: put `-1.0` in its place and leave it out of $H$. Do not change the input.

The program around your function reads the cases and prints the results.
