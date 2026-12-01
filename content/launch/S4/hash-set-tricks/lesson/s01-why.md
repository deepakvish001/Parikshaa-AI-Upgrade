You already know the hash set from `hash-sets-and-maps` and the frequency map from `hashing-patterns`. This chapter is about **tricks**: small ideas that turn a plain set into the answer for questions that look hard at first.

| the question | the trick | time |
|---|---|---|
| what is the longest run of consecutive numbers? | walk only from a run start, where `x - 1` is not in the set | O(n) |
| have I been in this cell before? | the pair (x, y) packed into 1 key | O(1) per step |
| is there a repeat within the last k days? | a set that holds only the last k values | O(n) |
| are 2 values within t of each other, at most k apart? | buckets of width t + 1 | O(n) |
| which points lie on 1 line? | the direction (dx, dy) divided by its gcd | O(n log C) |

These questions come from real work. A railway clerk wants the longest block of booked berths, to seat a family together. A delivery robot must know when it walks into a cell it has already cleaned. A cold store raises an alarm when 2 close readings come too near in time. A map app groups roads that run in the same direction.

Every trick still asks the set 1 thing: **is it there?** The answer costs O(1) on average. The skill is to choose **what** you put in the set. It can be the value itself, a pair, only the last k values, a bucket number, or a direction.

The brute force for each question compares pairs: about n²/2 checks, which is 2·10^10 for n = 2·10^5. The tricks bring that down to about n set steps.

> **Note:** Sorting solves many of these questions too, in O(n log n). Section 6 shows when sorting is the better choice.
