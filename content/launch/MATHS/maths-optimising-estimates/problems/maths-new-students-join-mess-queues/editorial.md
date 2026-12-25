## Problem

**Put `k` new students into queues with limits so that the sum of their turn numbers is smallest.**

```text
Input     Output
3 6       17
1 4 0
10 10 2
```

The free turn numbers are 2 to 10 at counter 1, 5 to 10 at counter 2, and 1 and 2 at counter 3. The six smallest are 1, 2, 2, 3, 4 and 5, and they add up to 17.

## Understand The Problem

- `a[i]` is how many already stand there, `c[i]` is how many fit.
- A turn number counts the student and everyone ahead.
- `-1` means the free space is smaller than `k`.

> **Note:** `k` can be 40 billion, so placing students one at a time is not possible.

## Coming Up With The Solution

### Example 1: two queues, one of them short on space

Take queues with 0 and 2 students, space 1 and 9, and 4 new students. Level 3 needs 1 student for the first queue and 1 for the second, 2 in all. Level 4 needs 3, level 5 needs 4. So level 5 fits exactly, with turns 1 and then 3, 4, 5, giving 13.

**Why this example?** The first queue fills up early, so the level keeps rising only in the second queue.

### Brute force

Put each student in the shortest queue with space, using a heap. It is correct, but 40 billion students take far too long.

### Optimal

Each queue offers the turn numbers `a[i]+1` up to `c[i]`, and a student takes one of them. So the best choice is simply the `k` smallest offered numbers. Equal sharing follows: no queue is raised higher while another with space is lower. Binary search the largest level `T` with `sum(min(c, max(a, T)) - a) <= k`. Add the turns up to `T` for every queue with the formula `top(top+1)/2 - a(a+1)/2`. The students left over each get turn `T + 1`.

## Writing The Solution

Read the input, call `totalTurns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-new-students-join-mess-q-run]]

The time complexity is O(n log C), C is the largest space and the extra space is O(n).

Common mistake: raising queues past their space, or keeping the sum in 32 bits.

**When every next step costs more than the last one, take the cheapest steps first, and find their border instead of walking to it.**
