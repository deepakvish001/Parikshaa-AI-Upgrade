## Problem

**Choose break positions so that every run has at most K characters and the breaks cost the least.**

```text
Input       Output
5 10        6
4 5 3 6 2
7 2 9 4
```

Breaking after lines 2 and 4 gives runs of 9, 9 and 2 characters and costs 2 + 4 = 6.

## Understand The Problem

- `len[i]` is the size of line `i` in characters.
- `cost[i]` is paid only if a break is taken after line `i`.
- If all lines fit in one run, the answer is 0.

> **Note:** Typing as long as possible is not right, because an earlier break may be far cheaper.

## Coming Up With The Solution

### Example 1: a cheap early break

Take lines of 2, 2, 2, 2 characters, K = 6, costs 9, 1, 9. Typing until it is full breaks after line 3 and pays 9. A break after line 2 pays 1 and leaves runs of 4 and 4.

**Why this example?** It shows that the fullest run is not the cheapest choice.

### Brute force

Let best[i] be the cheapest cost with a break after line i, and try every earlier break j whose run fits. With a huge K this is about 5 billion pairs for 10^5 lines.

### Optimal

best[i] = cost[i] + the smallest best[j] with prefix[i] - prefix[j] at most K. As i grows, the first allowed j never moves back. A queue of indexes with increasing best values gives the minimum at its front, and every index enters and leaves once.

## Writing The Solution

Read the input, call `minTiredness`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:typist-rests-with-long-breathl-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: removing only one old index from the front; several may fall out at once when a long line arrives.

**A moving window and a minimum over it means a monotonic queue.**
