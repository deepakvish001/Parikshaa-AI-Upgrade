## Problem

**Find the expected number of gift circles with no final-year student.**

```text
Input     Output
4         499122178
2 0 0 4
0010
```

Student 4 is already a clean circle. Chain 1 → 2 and student 3 are matched at random, and the chain closes on itself half the time. So the answer is 1 + 1/2.

## Understand The Problem

- Fixed slips are never changed.
- The free givers and free receivers are matched uniformly at random.
- A circle counts only if nobody in it is in the final year.

> **Note:** A fixed chain behaves like one student: it has one free start and one free end.

## Coming Up With The Solution

### Example 1: two clean chains and one marked chain

Take r = 3 chains with g = 2 clean. The answer is 1/2 + 1/3 = 5/6. Check: a clean chain alone is a circle with chance 1/3 each, giving 2/3, and the two clean chains form a circle with chance 1/6.

**Why this example?** It shows that the marked chain still changes the chances of the clean ones.

### Brute force

Try every matching. With many free students there are factorially many.

### Optimal

Closed circles of fixed slips are counted directly. Each open chain becomes one point; the lottery is then a uniform permutation of r points. A given set of j points forms one cycle with chance (j-1)! (r-j)! / r!. Summed over all sets of clean points this equals 1/r + 1/(r-1) + ... + 1/(r-g+1).

## Writing The Solution

Read the input, call `freeCircles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:gift-lottery-circles-without-f-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: adding 1 + 1/2 + ... + 1/g, as if clean chains only met each other.

**Contract fixed chains first; then it is just cycles of a random permutation.**
