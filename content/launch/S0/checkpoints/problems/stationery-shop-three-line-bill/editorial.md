## Problem

**Print the three lines of the bill for the notebooks.**

```text
Input      Output
30 4 200   Cost: 4 x 30 = 120
           Paid: 200
           Change: 80
```

4 notebooks at 30 rupees cost 120. Meena pays 200, so she gets 80 back.

## Understand The Problem

- `p` is the price of one notebook and `q` is how many.
- `m` is the money she gives.
- The bill needs the total and the change, which you work out.

> **Note:** The first line shows the count `q` first and the price `p` second, although the input gives the price first.

## Coming Up With The Solution

### Example 1: three pencils boxes

Say a box costs 40, she takes 3 and pays 150. The total is 40 * 3 = 120 and the change is 150 - 120 = 30. The bill reads 3 x 40 = 120, then 150, then 30.

**Why this example?** The price, the count and the change are all different, so a number printed in the wrong place is easy to see.

### Brute force

You could add the price once for every notebook. It gives the right total, but one multiplication does the same work at once.

### Optimal

Multiply `p` by `q` and keep it in `total`. The change is `m - total`. Then print the three lines with the words, the colon, the spaces and the signs exactly as shown.

## Writing The Solution

The input is already read for you. Write the rest in place of the comment.

[[code-tabs]]

## Testing / Reflection

[[visual:stationery-shop-three-line-bil-run]]

The time complexity is O(1) and the extra space is O(1).

Common mistake: printing the price before the count, or forgetting the space after a colon.

**Work out the numbers first, then copy the format exactly.**
