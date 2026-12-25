## Problem

**Place `m` sure passes so that the average of the class rates is the largest.**

```text
Input   Output
3 4     0.866667
0 1
4 5
2 2
```

The first class rises by 0.5, 0.17, 0.08 and 0.05 with its four toppers. Each of these beats the 0.03 of the second class, so all four go to the first one.

## Understand The Problem

- `p` and `t` are the passing and total students of one class.
- A topper adds 1 to both numbers of one class.
- The answer is the plain average of the `n` rates, not total passes divided by total students.

> **Note:** The rise of one class gets smaller with every topper it receives. That is why taking the largest rise now is safe.

## Coming Up With The Solution

### Example 1: a weak large class beside a small one

Take classes 0 of 100 and 1 of 2 with 2 toppers. The large class rises by about 0.01. The small one rises by 0.17, then by 0.08. Both toppers go to the small class, although its rate is higher.

**Why this example?** It shows that the lowest rate is not the right choice. The size of the class decides how much one student matters.

### Brute force

Try every split of the toppers among the classes, using a table over classes and toppers used. It costs about n times m squared, which is hopeless for 50000 classes.

### Optimal

The rise of class (p, t) is (t-p) / (t(t+1)), and it only falls as the class grows. So the best m rises overall can be taken one by one from the top. Keep a max-heap of rises. Take the top class, add one to p and t, and push it back with its new rise. Two different rises here stay different as `double` numbers, so comparing them is safe.

## Writing The Solution

Read the input, call `bestAverage`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-extra-toppers-best-ave-run]]

The time complexity is O((n + m) log n) and the extra space is O(n).

Common mistake: forgetting to push the class back with its new rise, or computing t(t+1) in a 32-bit integer after a class has grown past 46340.

**When every extra unit helps less than the one before, always take the biggest gain from a heap.**
