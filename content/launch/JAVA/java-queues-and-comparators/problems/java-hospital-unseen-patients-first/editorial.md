## Problem

**How do you keep patients in order when the last check time of some of them does not exist?**

```text
Input                Output
5                    fatima
arrive sunil 2 40    gopal
arrive fatima 4 90
arrive gopal 2 15
call
call
```

In the first sample fatima has danger 4 and goes first. sunil and gopal both have danger 2, and minute 15 is older than minute 40.

## Understand The Problem

- `null` here means "never checked", which is older than any minute.
- Minute `0` is an ordinary value and comes after every `null`.

> **Note:** danger goes from high to low, the other keys go from small to large.

## Coming Up With The Solution

### Example 1: never against zero

Add `omar 1 0`, then `tara 1 -`. Danger is equal. The second key is the minute: `nullsFirst` says that `null` is before 0, so tara is called first and omar next.

**Why this example?** a solution that writes 0 for `null` sees a tie here and picks omar by name.

### Brute force

Keep a list and scan all of it at each call. With 80000 commands the scans add up to hundreds of millions of steps.

### Optimal

A `PriorityQueue` with a chained comparator does the whole job. Take `comparingInt` on danger and reverse it at once. Then use the two-argument `thenComparing`: the first argument picks the key, the second says how to compare two keys. Give it `Comparator.nullsFirst(Comparator.naturalOrder())`, which treats `null` as smaller than every `Integer` and compares two `null` values as equal, so the chain moves on to the name. Finish with `thenComparing` on the name. `poll` returns `null` when the room is empty.

## Writing The Solution

Make one `WaitingRoom`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: `thenComparing(p -> p.checked)` alone throws a `NullPointerException` as soon as a `null` is compared, and replacing `null` by 0 gives a wrong order.

**A missing value needs its own place in the order, and `nullsFirst` gives it one.**
