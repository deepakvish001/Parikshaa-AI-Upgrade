## Problem

**How do you hand out reports that look at the board only when they are run?**

```text
Input     Output
7         1 9 9
add 4     used
make 5
add 9
add 6
grace 2
run 1
run 1
```

Report 1 is made when the board holds only 4. When it runs, the board holds 4, 9 and 6 and the grace is 2, so the limit is 7.

## Understand The Problem

- `low` belongs to the report; the delays and the grace belong to the board and are read late.
- Each `make` needs its own report, even for an equal `low`.

> **Note:** running a report twice prints `used`, even if it listed nothing.

## Coming Up With The Solution

### Example 1: a plan made early

Set the grace to 3, make a report with `low = 1`, then add 2 and 5, then set the grace to 0 and run. The limit is now 1, so both delays are listed: `2 7 2`. A report that remembered grace 3 would list only 5.

**Why this example?** both the data and the grace changed between making and running.

### Brute force

Store `low` and a `used` flag for each report and filter the list at run time. It works, but you rebuild by hand what a stream already does.

### Optimal

`delays.stream().filter(...)` reads nothing. The list's stream binds to the list when the terminal step starts, so it sees every delay added until then. The lambda keeps a copy of the local `low`, but `grace` is a field: the lambda reads it through the board each time it runs. A stream is single use, so the second `collect` throws `IllegalStateException`. So `report` is one line that returns a fresh stream.

## Writing The Solution

Make one `LateBoard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * q) and the extra space is O(q).

Common mistake: collecting inside `report` and returning a stream of the copy, which freezes the delays too early.

**A stream is a plan: it works once, and with the values of that moment.**
