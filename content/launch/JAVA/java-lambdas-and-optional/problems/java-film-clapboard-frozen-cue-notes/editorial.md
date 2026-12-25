## Problem

**How do you make notes that remember an old value, see a current value and count their own reads?**

```text
Input   Output
2 5     2 7 8 1
3 7     1 3 3 1
4 1 2   2 7 8 2
2 2
3 2
3 1
3 2
```

Both cues were added in one call, scene 1 at take 3 and scene 2 at take 7. After the retake of scene 2 its cue reports 7 then 8. Its second read reports count 2, while the other cue is still at 1.

## Understand The Problem

- The second number is fixed when the cue is made; the third is looked up when the cue is read.
- The fourth number belongs to one cue, not to the scene and not to the batch.

> **Note:** the loop variable `s` changes, so a lambda cannot use it directly.

## Coming Up With The Solution

### Example 1: a retake between two reads

One scene at take 6. Make a cue: it copies scene 1 and take 6, and gets a new counter. Read it: `1 6 6 1`. Retake, so the array holds 7. Read again: `1 6 7 2`. The copy stayed 6, the array lookup followed the change.

**Why this example?** the same cue shows both a frozen value and a live value.

### Brute force

Log the name of every cue that is read and count that name in the log at each read. It gives right answers, but with 40000 reads it walks the log about 800 million times in all.

### Optimal

Java lets a lambda capture a local variable only if it is effectively final, so declare `scene` and `frozen` inside the loop body; each round gets new ones. The array reference `takes` never changes, but its contents may, and the lambda reads them at call time. For the counter use `int[] reads = {0}` created inside the loop: the reference is final and the number inside it can grow. The lambda's body runs only on `get()`, never when the cue is added.

## Writing The Solution

Read the input, call `addCues`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total cues + q) and the extra space is O(cues).

Common mistake: reading `takes[scene]` inside the lambda for the old take, which moves with every retake.

**A lambda copies local values and keeps object references; choose which one you need.**
