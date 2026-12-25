## Problem

**Which patients are among the k most urgent, counting everyone tied with the last of them?**

```text
Input      Output
1          2 bala chetan
4 2
asha 3
bala 9
chetan 5
divya 1
```

With `k = 2` the urgencies 9 and 5 are the two highest, and 5 belongs to one patient only, so exactly bala and chetan are called.

## Understand The Problem

- `k` counts patients, not different urgency levels.
- The answer can be longer than `k`, and shorter when the table is small.
- Inside one urgency the arrival order stays.

> **Note:** equal urgency at the cut decides the length of the answer.

## Coming Up With The Solution

### Example 1: a tie at the last place

Take urgencies 6, 9, 6, 2 and `k = 2`. From high to low they read 9, 6, 6, 2. The second value is 6, so everyone with 6 or more is called: the 9 first, then the two patients with 6 in the order they came.

**Why this example?** cutting after two rows would call one of the two equal patients and send the other home.

### Brute force

Sort all patients by urgency with a stable sort, look at the urgency in place `k`, and keep every row that is at least that high. At these sizes this is fast enough, but it is several steps and each can go wrong.

### Optimal

`nlargest(k, "urgency", keep="all")` does all of it in one call. It returns rows from the largest value down, keeps equal values in their original order, and when the k-th value is repeated it adds all the rows that share it. With the default `keep="first"` the answer is always at most `k` rows long, which is the trap here.

## Writing The Solution

Read the input, call `most_urgent`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) per case and the extra space is O(n).

Common mistake: using `head(k)` after sorting, or `nlargest` without `keep="all"`.

**Decide what happens to a tie at the cut before you write any top-k line.**
