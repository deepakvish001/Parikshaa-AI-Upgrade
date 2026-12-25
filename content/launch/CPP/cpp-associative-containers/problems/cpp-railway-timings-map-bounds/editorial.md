## Problem

**How do you find the nearest departure on either side of a time, and remove a whole stretch of times, fast?**

```text
Input       Output
7           111
1 600 111   222
1 720 222   111
2 600       1
3 600       -1
4 700       1
5 600 600
4 700
```

The question "from 600" includes the train at 600, the question "after 600" does not. Cancelling the range 600 to 600 removes one train, so 700 has nothing before it.

## Understand The Problem

- A second `put` at the same time replaces the train, so the board never holds two at one time.
- `cancel` includes both ends.

> **Note:** `-1` means there is no such train.

## Coming Up With The Solution

### Example 1: three trains

Put trains at 100, 200 and 300. For time 200, `lower_bound` stands on 200 and `upper_bound` on 300. The latest time up to 200 is the entry before `upper_bound`, which is 200. Cancel 150 to 300: from `lower_bound(150)`, the 200 entry, to `upper_bound(300)`, the end, so two trains go and 100 stays.

**Why this example?** it shows the exact hit and the gap between two keys.

### Brute force

Look at every departure for each question and keep the best candidate. With about `40000` departures and `40000` questions that is over a billion visits, far too slow for the time limit.

### Optimal

A `map` is a balanced search tree. Its member `lower_bound` and `upper_bound` go down the tree in `O(log n)`. For the latest time up to `t`, take `upper_bound(t)` and step back once, unless it is `begin()`. To cancel, erase the half-open range from `lower_bound(a)` to `upper_bound(b)`; its cost is small, because every entry is erased only once.

## Writing The Solution

Make one `Timetable`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log n) and the extra space is O(n).

Common mistake: calling `std::lower_bound(m.begin(), m.end(), ...)`. It gives the right answer, but map iterators cannot jump, so it walks node by node.

**Ask the map itself for its bounds.**
