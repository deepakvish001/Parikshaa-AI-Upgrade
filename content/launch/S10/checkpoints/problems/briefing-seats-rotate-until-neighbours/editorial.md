## Problem

**Find the first whistle after which two chosen cadets sit on neighbouring seats.**

```text
Input           Output
7 1 4           8
2 3 1 5 6 7 4
```

The loops have lengths 3 and 4. Only at time 8 are the two cadets on seats 3 and 4.

## Understand The Problem

- `p[i]` is where the cadet on seat `i` goes, not who comes to seat `i`.
- Each cadet stays on one loop of seats for ever.
- The answer can be far larger than `n`, even above 2 billion.

> **Note:** The two cadets can never share a seat, because a whistle moves everyone to different seats.

## Coming Up With The Solution

### Example 1: loops of length 2 and 3

Let the first cadet go round seats 1, 5 and the second round seats 3, 7, 4. After 0 whistles they are on 1 and 3, after 1 on 5 and 7, after 2 on 1 and 4, after 3 on 5 and 3, after 4 on 1 and 7, after 5 on 5 and 4. So 5 whistles, which is the pair of steps 1 in the first loop and 2 in the second.

**Why this example?** The first useful time is not at the first useful step of either loop, so we must compare times.

### Brute force

Move both cadets one whistle at a time. With loops of 50000 and 49999 seats the pair repeats only after about 2.5 billion whistles.

### Optimal

Write each loop as a list. If both cadets are on one loop, the pair repeats after one loop length, so check every time below it. Otherwise the first cadet is on step `u` at times equal to u modulo L1, and then only two seats are neighbours. For each of them that lies on the second loop at step `v`, we need t = u (mod L1) and t = v (mod L2). It has a solution exactly when g = gcd(L1, L2) divides v - u; then t = u + L1 * k, where k = (v - u) / g times the inverse of L1 / g, modulo L2 / g. Take the smallest.

## Writing The Solution

Read the input, call `firstWhistle`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:briefing-seats-rotate-until-ne-run]]

The time complexity is O(n + L log n), L is a loop length and the extra space is O(n).

Common mistake: assuming the loop lengths are coprime, or stopping at the first u that can be solved.

**Two loops give two congruences; the gcd decides if they can meet.**
