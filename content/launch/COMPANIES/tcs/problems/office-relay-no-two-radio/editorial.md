## Problem

**Find the fewest hops from computer 1 to computer n when two radio links may not follow each other.**

```text
Input   Output
4 4     2
1 2 1
2 4 0
1 3 0
3 4 1
```

The route 1, 2, 4 uses a radio link and then a cable, which is allowed, so the answer is 2.

## Understand The Problem

- The rule is about two hops in a row, not about the total number of radio hops.
- A computer may be visited twice, and going back and forth over a cable is a legal way to rest between two radio hops.
- With one computer the answer is 0.

> **Note:** A plain search that marks each computer once is wrong, because how you arrived changes what you may do next.

## Coming Up With The Solution

### Example 1: a cable spur

Links 1-2 radio, 2-4 radio, and 2-3 cable. Going 1, 2, 4 is not allowed. Going 1, 2, 3, 2, 4 is allowed and takes 4 hops, although it returns to computer 2.

**Why this example?** The shortest legal route visits one computer twice, so a visited mark per computer fails.

### Brute force

Relax every link again and again until no count improves. A chain of 50000 computers needs about 50000 rounds of 50000 links.

### Optimal

A state is a pair: the computer and whether the last hop was radio. There are only 2n states. Breadth-first search from computer 1 with a cable arrival. From a radio arrival, skip radio links. The first time a state of computer n leaves the queue gives the answer, and if the queue empties first the answer is -1.

## Writing The Solution

Read the input, call `fewestHops`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:office-relay-no-two-radio-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: keeping one visited flag per computer, or forbidding a return to the computer you just left.

**If the rules depend on history, put exactly that piece of history into the state.**
