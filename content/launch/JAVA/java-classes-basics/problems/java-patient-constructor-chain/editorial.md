## Problem

**How do three constructors share one place that stores and checks the values?**

```text
Input            Output
2                full
3 asha 34 bone   asha 34 bone
1 ravi           full
                 two
                 one
                 ravi 0 general
```

For `ravi`, the one-value constructor calls the two-value one, which calls the three-value one. That one stores and prints `full` first, then control returns and `two` and `one` follow.

## Understand The Problem

- The words come out from the longest constructor to the shortest.
- An age outside `0` to `120` is stored as `0`, however the file was opened.

> **Note:** the ward is `general` unless the input gives one.

## Coming Up With The Solution

### Example 1: a name and an age

Open a file with `lata` and `60`. The two-value constructor runs `this("lata", 60, "general")`. The full one stores the three values and prints `full`. Back in the two-value one, `two` is printed. The file shows as `lata 60 general`.

**Why this example?** it shows that the line after `this(...)` waits until the other constructor is done.

### Brute force

Each constructor could set all three fields and print every word itself. Then the age rule is written three times, and changing the limit means finding all the copies.

### Optimal

Write the full constructor first; it is the only one that assigns fields and checks the age. The two-value constructor supplies `general`, the one-value constructor supplies age `-1`, and both pass the job on with `this(...)`. Java demands that this call is the first statement, so every print after it happens once the longer constructor has finished.

## Writing The Solution

Make one `Patient`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: letting the one-value constructor jump straight to the full one. The fields are the same, but the chain is shorter and the line `two` never appears.

**Store and check in one constructor and let the others lead to it.**
