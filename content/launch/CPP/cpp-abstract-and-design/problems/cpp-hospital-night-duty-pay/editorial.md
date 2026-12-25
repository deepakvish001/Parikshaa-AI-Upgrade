## Problem

**How do you pay a person when only the object itself knows which roles it has?**

```text
Input    Output
3        1400
N 2 -1   1300
D 3 1    0
V        2700
```

The nurse is not on call, so only the nights count: 1400. The doctor earns 900 and 400 for the call. The visitor passes no test.

## Understand The Problem

- `calls` of `-1` means the object has no `OnCall` part at all.
- A surgeon is also a doctor, so both rules pay.

> **Note:** the total of many pays needs `long long`, and so does one large pay.

## Coming Up With The Solution

### Example 1: a surgeon who is on call

A surgeon has 2 patients, 1 operation and 3 calls. The nurse test gives null. The doctor test succeeds: 600. The surgeon test succeeds: 9000 more. The `OnCall` test crosses over to the second base and succeeds: 1200 more. The pay is 10800.

**Why this example?** one object passes three different tests.

### Brute force

Write one branch for each exact class: nurse, nurse on call, doctor, doctor on call and so on. It works, but each new role doubles the branches and the same money rules are copied many times.

### Optimal

A `dynamic_cast` to a pointer asks "is this object also a `T`?" and answers with a pointer or null. It follows inheritance, so a surgeon passes the test for `Doctor`. It also works sideways: from `Person` to `OnCall`, though the two are unrelated, when the real object has both bases. So each pay rule gets its own `if`, and the results are added. No class needs a type code.

## Writing The Solution

Read the input, call `payFor`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: joining the tests with `else`, which stops at `Doctor` and never pays the operations.

**One role, one test, one addition.**
