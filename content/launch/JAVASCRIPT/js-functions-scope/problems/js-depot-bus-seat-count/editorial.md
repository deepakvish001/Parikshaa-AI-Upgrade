## Problem

**Keep a fixed seat limit and a changing head count, each declared with the right word.**

```text
Input   Output
5 4     yes 3
1 3     no 3
1 4     2
2 1     0
3 0     locked
```

The bus has 5 seats. Three board. Four more would make 7, so they are refused and the count stays 3. One gets down, leaving 2, and the return to the depot makes it 0. The final try to change `SEATS` fails, so the last line is `locked`.

## Understand The Problem

- A group boards completely or not at all.
- The program itself writes to `onBoard`, so that name must accept a new value.
- The program also tries to write to `SEATS`, and that must fail.

> **Note:** a group that fills the last seat exactly still fits.

## Coming Up With The Solution

### Example 1: a small minibus

Take 4 seats. A group of 4 arrives: `0 + 4` is not more than 4, so all board and the count is 4. A group of 1 arrives: `4 + 1` is more than 4, so it is refused. Then 6 want to get down, but only 4 are there, so the count becomes 0 and never negative.

**Why this example?** it shows both limits, the full bus and the empty bus.

### Brute force

One could push an entry into a list for every person who boards and pop one for every person who leaves. The answers are right, but the list can hold 1000 entries for something a single number says.

### Optimal

The seat count never changes, so declare it with `const`; JavaScript then throws a `TypeError` if anyone tries to replace it. The head count changes, so declare it with `let`. Both sit outside the functions, so `board`, `leave` and the program see the same two names. `board` first checks whether `onBoard + k` is within `SEATS` and only then adds. `leave` takes the larger of 0 and `onBoard - k`.

## Writing The Solution

Read the input, call `board`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: declaring the count with `const`, which crashes at the first change, or the limit with `let`, which leaves it open to be overwritten.

**Start with `const`, and change it to `let` only when the name really needs a new value.**
