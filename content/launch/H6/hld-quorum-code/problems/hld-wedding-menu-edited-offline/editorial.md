## Problem

**Keep on each phone exactly the versions of the dish that no other known version has already seen.**

```text
Input           Output
10              0 paneer 1,0
2               1 paneer 1,0
edit 0 paneer   1 rajma 1,1
send 0 m1       0 dosa 2,0
get 1 m1        0 rajma 1,1 | dosa 2,0
edit 1 rajma    0 kofta 3,1
edit 0 dosa     0 kofta 3,1
send 1 m2
get 0 m2
edit 0 kofta
get 0 m1
```

`rajma` has counts `1,1` and `dosa` has `2,0`. Each is larger in one place, so both stay until somebody who sees both picks `kofta`.

## Understand The Problem

- The counts are not a time. They say which edits a version was built on.
- "At the same time" means only that neither knew of the other. There may be hours between them.
- The phone does not choose. A person sees both dishes and decides, and that edit covers both.

> **Note:** At most `p` versions can be held: 2 versions made by the same phone always know of each other.

## Coming Up With The Solution

### Example 1: a side with more edits

Phone 0 edits 3 times: `kofta` with `3,0`. Phone 1, without a network, edits once: `rajma` with `0,1`. When they meet, `3,0` is larger in place 0 and `0,1` in place 1. Both stay. The next edit on phone 0 has `4,1`, and it is newer than both.

**Why this example?** 3 edits do not beat 1 edit. The person on phone 1 has never seen `kofta`, so nobody has decided against `rajma`.

### Brute force

Carry the whole set of known edits in every version. It is easy to believe, but after 2000 edits each message carries a list of up to 2000 numbers.

### Optimal

Edits of one phone come in order, so the number of the last known one stands for all before it. `p` counts replace the set. Compare place by place, and take the largest of each place when a person settles.

## Writing The Solution

Make one `Phone`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(p³) per message at most and the extra space is O(p²) per phone.

Common mistake: Keeping the version with the later time or the larger sum. It always gives 1 answer, and it silently throws away somebody's work.

**If neither version knew of the other, no rule can say which is right, so keep both and ask.**
