A carpenter's carving machine has `d` motors. Each motor slides the blade along its own rail, so a place of the blade is a list of `d` numbers in millimetres. The blade moves from `start` to `end`. The **step** is $v = end - start$, one number $v_i$ for each motor $i$.

The size of a step is called its **norm**, and there is more than one way to measure it:

- **L1 norm**: the distance if the motors run one after another.
- **L2 norm**: the straight distance between the two places.
- **Max norm**: the longest slide of any single motor.

$$\|v\|_1 = \sum_{i=1}^{d} |v_i| \qquad \|v\|_2 = \sqrt{\sum_{i=1}^{d} v_i^2} \qquad \|v\|_{\text{max}} = \max_i |v_i|$$

Here $|v_i|$ is the size of $v_i$ without its sign.

**Write `three_lengths(start, end)`.** Both are 1-D float arrays of length `d`. Return the L1 norm, the L2 norm and the max norm of the step, in this order. If the blade does not move, all three are 0. Do not change the inputs.

The program around your function reads the cases and prints the results.
