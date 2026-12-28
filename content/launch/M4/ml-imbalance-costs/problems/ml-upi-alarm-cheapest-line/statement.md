A payment app gives every transfer a **risk score** from 0 to 1. After a week the team knows which transfers were really fraud. Now they want one alarm line: a transfer is stopped when its score is **at least** the line.

A fraud that is not stopped costs `miss` rupees. An honest transfer that is stopped costs `noise` rupees.

$$\text{cost}(line) = \text{miss} \cdot \#\{\text{fraud},\ s < line\} + \text{noise} \cdot \#\{\text{honest},\ s \ge line\}$$

**Write `cheapest_line(scores, fraud, miss, noise)`.** `scores` is a 1-D float array and `fraud` a 1-D array of 0 and 1. The line is one of the scores, or `2.0`, which stops nothing. Return the line with the smallest cost and that cost. If several lines cost the same, return the **largest** of them. Do not change the inputs. One case can have 50000 transfers, so the function must be fast.

The program around your function reads the cases and prints the results.
