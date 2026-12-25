## Problem

**How do you turn a circle of names by a huge number of places quickly?**

```text
Input              Output
3 5                asha
asha bina chitra   chitra
F                  asha
R 1                asha bina
F
D
F
```

The line starts as asha, bina, chitra. One turn forward brings chitra, the last, to the front. After she goes home, asha is at the front.

## Understand The Problem

- `R k` with `k > 0` brings names from the back to the front.
- The line may be empty, and then `D` and `R` do nothing.
- Every `F` prints one name, and the whole line is printed at the end.

> **Note:** turning by the length of the line changes nothing, so only `k` modulo the length matters.

## Coming Up With The Solution

### Example 1: turning a line of four

Take `a b c d`. A turn of 1 gives `d a b c`, because the last one moves to the front. A turn of -2 from there sends two front names back: `b c d a`. A turn of 4 changes nothing. A turn of 9 is the same as a turn of 1 and gives `a b c d` again.

**Why this example?** both directions and a turn longer than the line appear in four small steps.

### Brute force

Move one nurse at a time, `abs(k)` times. The answer is right, but one command can ask for a billion moves, which never finishes in time.

### Optimal

A `deque` can remove and add at both ends in constant time, and `rotate(k)` does the turning. It first reduces `k` by the length, so even `k` equal to a billion costs at most one pass over the names. `popleft` sends the front nurse home, `append` adds one at the back, and `q[0]` reads the front.

## Writing The Solution

Make one `DutyCircle`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(n).

Common mistake: guessing the direction of `rotate`; a positive number moves the right end to the left end.

**For anything circular that loses and gains people at the ends, think of a deque and `rotate`.**
