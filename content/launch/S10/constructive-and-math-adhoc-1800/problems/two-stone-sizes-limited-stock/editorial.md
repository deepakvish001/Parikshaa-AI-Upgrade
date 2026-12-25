## Problem

**For each load, use stones of two weights on either pan, within the stock, and count the fewest stones.**

```text
Input        Output
4 5 8 3 2    2 3 3 -1
3 21 11 40
```

11 kilos is not made by adding, but two stones of 8 against one of 5 give it with 3 stones.

## Understand The Problem

- A stone beside the vegetables subtracts its weight.
- Each box has its own limit.
- Every load starts again with full boxes.

> **Note:** Greedy with the heavier stone fails, because a heavy stone on the wrong pan can save many light ones.

## Coming Up With The Solution

### Example 1: a limit that pushes the answer away from the best

Take a = 3, b = 10 and a load of 20 kilos. Two stones of 10 do it. If there is only one stone of 10, one of it leaves 10, which stones of 3 cannot make. The next choice is ten stones of 3 against one stone of 10, since 30 - 10 = 20. That is 11 stones, and it needs p to be at least 10. With fewer stones of 3 the answer is -1.

**Why this example?** It shows that a limit can move the answer far along the line of solutions.

### Brute force

Try each number of first stones between -p and p. With p up to a billion and many buyers this is hopeless.

### Optimal

Let g be the gcd of a and b. If g does not divide w, print -1. Otherwise x is fixed modulo b/g, found once by the extended Euclidean method. The limits on x and on y = (w-ax)/b give one interval of x. The cost is a convex function of x made of straight pieces, bending at 0 and at w/a. Its smallest value on allowed points is next to a bend or at an end of the interval, so test those six.

## Writing The Solution

Read the input, call `stonesNeeded`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-stone-sizes-limited-stock-run]]

The time complexity is O(n + log a) and the extra space is O(n).

Common mistake: Forgetting to place stones beside the vegetables.

**For a convex cost on an arithmetic progression, look only at bends and ends.**
