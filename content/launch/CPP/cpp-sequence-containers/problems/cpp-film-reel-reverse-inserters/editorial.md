## Problem

**How do you put a whole clip at the front, the back or behind the title of a reel, and read the reel from its end?**

```text
Input    Output
4        11 10 3 2
2 10 2   7 330082910
1 1 3
3 7 2
4 4
```

The first clip makes the reel 10, 11. The front clip gives 1, 2, 3, 10, 11. The clip 7, 8 goes behind the title 1. Read from the end, the last four frames are 11, 10, 3, 2.

## Understand The Problem

- A clip always keeps its own order in the reel.
- The last frames are printed from the very last one backwards.
- The check number changes if any two different frames swap places.

> **Note:** the title is the first frame at the moment the clip arrives.

## Coming Up With The Solution

### Example 1: a clip behind the title

Take the reel 4, 9 and the clip 6, 7. Behind the title it gives 4, 6, 7, 9. The same clip at the front would give 6, 7, 4, 6, 7, 9. Reading the last two frames from the end gives 9 and then 7.

**Why this example?** it shows both places where order can go wrong: the clip and the reading direction.

### Brute force

Build a new reel for every clip: first one part, then the clip, then the rest. It is correct, but with a reel of a million frames and twenty thousand clips it copies billions of numbers.

### Optimal

A `deque` adds frames at both ends without moving the rest. `copy` needs somewhere to write, and an insert iterator turns each write into an insertion. `back_inserter` appends in order. `front_inserter` pushes each frame in front of the previous one, so feed it the clip from `rbegin()` to `rend()`. `inserter(reel, reel.begin() + 1)` keeps the order behind the title. For the last frames, build a vector from `rbegin()` to `rbegin() + take`, where `take` is not more than the size.

## Writing The Solution

Read the input, call `addFront`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total frames) and the extra space is O(total frames).

Common mistake: using `front_inserter` with `begin()` and `end()` of the clip, which puts the clip in backwards.

**Choose the iterator that writes where you want, and check which way it leaves the order.**
