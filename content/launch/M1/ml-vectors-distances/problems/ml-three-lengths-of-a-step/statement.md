Return three norms of the step from `start` to `end`.

A blade's place is `d` numbers in millimetres, one per motor. The **step** is $v = end - start$, one number $v_i$ per motor $i$. A **norm** measures its size:

- **L1 norm**: the distance if motors run one after another.
- **L2 norm**: the straight distance.
- **Max norm**: the longest slide of any single motor.

$$\|v\|_1 = \sum_{i=1}^{d} |v_i| \qquad \|v\|_2 = \sqrt{\sum_{i=1}^{d} v_i^2} \qquad \|v\|_{\text{max}} = \max_i |v_i|$$

Here $|v_i|$ is $v_i$ without its sign.

**Write `three_lengths(start, end)`.** Both are 1-D float arrays of length `d`.

**Return the L1 norm, the L2 norm and the max norm of the step, in this order.** If the blade does not move, all three are 0. Do not change the inputs. The surrounding program reads the cases and prints the results.
