## Problem

**How do we keep 60 yes or no answers per student and ask questions about many days at once?**

```text
Input       Output
2 7         2
mark 1 1    1
mark 1 60   58
mark 2 60   000000000000000000000000000000000000000000000000000000000001
days 1      eaten 3
both 1 2
nobody
show 2
```

Bit 0 of student 1 and bit 59 of both students are set. The AND of the two sets has one bit, the OR of all has two, so 58 days stay free. `show 2` ends in `1`.

## Understand The Problem

- Day `d` lives in bit `d - 1`.
- `flip` changes all 60 days, also the ones never marked.
- `show` starts with day 1.

> **Note:** an `int` has only 32 bits, so it cannot hold 60 days.

## Coming Up With The Solution

### Example 1: a flip after two marks

Take one student. Mark days 3 and 4, then flip: bits 2 and 3 are now 0 and the other 58 are 1. `days` gives 58 and `full` says no. Mark days 3 and 4 again and all 60 bits are set, so `full` says yes. `show` then prints sixty ones.

**Why this example?** it shows that `flip` works on the whole record and `all` needs every bit.

### Brute force

Keep `bool ate[200][61]` and loop over the days for each question, and over every student and day for `nobody`. That is up to 12000 steps for one `nobody`, fine here, but it needs a loop written by hand for every question.

### Optimal

`bitset<60>` holds 60 bits and offers the set operations directly. `set`, `reset` and `flip` change bits, `count` counts the ones, `all` asks whether each one is set, `&` keeps the days both have, and `|` collects the days anybody has. For `show`, take `to_string` and reverse it, since it writes bit 59 first.

## Writing The Solution

Make one `Register`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(n).

Common mistake: printing `to_string()` as it is and reading the leftmost character as day 1.

**A bitset is a small set with fixed size; remember that its text runs from high bit to low.**
