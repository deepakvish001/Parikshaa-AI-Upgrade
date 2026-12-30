## Problem

**Keep the logs of a few servers through crashes, choose the best log each time, and say what the choice costs.**

```text
Input              Output
13                 taken
Main North South   taken
write a1           taken
write a2           South drops -
write a3           North drops -
copy South 1       Main down, primary North, lost a3
copy North 2       taken
crash Main         South drops -
write b1           Main up
copy South 5       Main drops a3
back Main          South drops -
copy Main 1        log a1 a2 b1
copy South 1
log
```

`North` holds 2 of 3 writes and `South` only 1. Promoting `North` loses `a3`; promoting `South` would lose `a2` too.

## Understand The Problem

- A replica that is behind makes a loss, even though the primary had answered `taken`.
- An old primary comes back with writes that nobody follows any more. They go at its next `copy`.
- Between `back` and that `copy` its log looks long, and this is the dangerous moment.

> **Note:** A write counted as lost may appear again if only the old log is left. The rule allows it; the log of the primary is the truth.

## Coming Up With The Solution

### Example 1: long against new

The old primary has `x y z`, all of term 1. The new one was promoted with `x` and took `p` in term 2; a third server copied `x p`. The new primary crashes just after the old one is back. Lengths are 3 and 2, last terms are 1 and 2. The third server wins, and nothing is lost.

**Why this example?** By length alone, `y z` would return and `p`, a newer write, would be gone.

### Brute force

Draw each write as a node that points to the write before it. A log is then a path, and the loss is what one path has and the other lacks. It is clear, but it walks whole paths for each question.

### Optimal

Store pairs of term and item. The rank of a log is the last term, then the length, and Python's `max` over the servers in their order keeps the first of equals. One helper counts the common beginning; `copy` uses it to cut, and a promotion uses it to list the loss. Save the log of the crashed primary, because the promotion may happen much later, when somebody comes back.

## Writing The Solution

Make one `Group`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(length of the log) per copy or promotion and the extra space is O(servers × log).

Common mistake: Computing the loss as everything beyond the winner's length. This holds only while the winner's log is a part of the old one.

**Newer beats longer, and the common beginning of two logs is the only part both agree on.**
