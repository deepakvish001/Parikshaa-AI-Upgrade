## Problem

**Walk down an unseen quadratic with one reading a step, and learn a table that stands in for the inverse of $A$.**

```text
Input       Output
2           -0.111111111 0.444444444 0.458122847
2 1 0.001   0.506172840 -0.024691358 0.506774710
2 0         4.000000000 4.000000000
0 1         5.000000000 5.000000000
0 0
1 1
1 0
1 2 0.001
-1
0
1
5
```

Case 1 reads at (1, 1) and at (-1, 0). The slopes (2, 1) and (-2, 0) differ by (-4, -1), so the bend is 8 + 1 = 9.

## Understand The Problem

- The limit is one reading for the start and one for each step.
- $H$ changes only when the strain bends up along the step.
- The advice shows $H$ itself, so a right path with a wrong table still fails.

> **Note:** With exact steps the directions satisfy $p_i^\top A p_j = 0$. So a bowl is solved after at most `d` steps, and after `d` full steps $H$ is the inverse of $A$.

## Coming Up With The Solution

### Example 1: one rope

Let the slope be $4x - 8$ and $x = 0$. The first reading is -8, so $p = 8$. The reading at 8 is 24, the difference is 32 and the bend is 8 times 32 = 256. The step length is 64 / 256 = 0.25, so $x = 2$. The slope there is -8 + 0.25 times 32 = 0, found without a third reading. Then $s = 2$, $y = 8$ and $H$ becomes 0.25.

**Why this example?** Every number of a step comes from one difference of two readings.

### Brute force

Build $H'$ from its two properties in a new basis and go back with an inverse. That costs $d^3$ a step, and the plain program must also look at $A$.

### Optimal

The difference of the readings at $x + p$ and $x$ is $A p$. It gives $c$, $\alpha$, and $y = \alpha A p$, so the next slope is $g + y$. For the table, split any $v$ into $y (s^\top v) / (s^\top y)$ and a rest at right angles to $s$. That gives $H' = V H V^\top + s s^\top / (s^\top y)$ with $V = I - s y^\top / (s^\top y)$. Multiplied out, it needs only $H y$ and outer products.

## Writing The Solution

Read the input, call `tune_ropes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(steps * d^2) and the extra space is O(d^2).

Common mistake: Reading the gauges again after the move. The slope is a straight line, so two readings on a line tell you all of it.

**One well placed reading gives the step, the next slope and the lesson for the table.**
