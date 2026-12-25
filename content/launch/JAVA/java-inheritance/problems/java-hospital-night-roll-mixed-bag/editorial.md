## Problem

**Which class gives points to every kind of thing on a mixed list and keeps their total?**

```text
Input   Output
3 4     16
S 2 1   20
D 0 4   0
Z       36
p 1
p 2
p 3
t
```

Place 1 is a `SeniorNurse` with 2 nights and 1 junior: 6 plus 10. Place 2 is a doctor who is not on call: 5 times 4. Place 3 is `null`. The total is 36.

## Understand The Problem

- The list is an `Object[]`, so nothing is known about a place until you test it.
- `null` and "some other object" are two different rows of the table.

> **Note:** a `SeniorNurse` passes `instanceof Nurse` too.

## Coming Up With The Solution

### Example 1: a doctor who is off call

Take a `Doctor` with `onCall` false and 3 surgeries. The test `o instanceof Doctor d && d.onCall` is false because of the second half. The next test, a plain `Doctor d`, is true and gives 15. Without that line the doctor would slide down to "any other object" and get 1.

**Why this example?** a guard can fail although the type test passed, and the object still needs its own answer.

### Brute force

For every `t` call `points` on all places. With 30000 places and up to 60000 totals that is well over a billion type tests.

### Optimal

Write `points` as a ladder of pattern tests, narrow types first: `SeniorNurse` before `Nurse`, the on-call doctor before the plain doctor, and `null` handled at the top. Keep a running sum. On `replace` add the new points and take away the old ones.

## Writing The Solution

Make one `Ledger`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: testing the parent class first, which makes the child's row unreachable for the object.

**Narrowest test first, and every failed guard still needs a home.**
