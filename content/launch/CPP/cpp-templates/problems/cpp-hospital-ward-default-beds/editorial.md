## Problem

**Which single template gives all three wards, with `int` and 4 beds when nothing else is said?**

```text
Input      Output
5          YES 3
1 A 7      YES 3
2 A ravi   YES 2
1 A 9      7 3
1 D        EMPTY 2
3 D
```

Tokens 7 and 9 go to ward 1 and `ravi` to ward 2. The discharge from ward 1 returns 7, the older token. Ward 3 is empty, so it prints `EMPTY` and 2.

## Understand The Problem

- The three wards differ only in the type and the number of beds.
- A refused patient is forgotten and never comes out later.
- Every answer ends with the free beds of the ward that was asked.

> **Note:** `Ward<>` still needs the angle brackets here, because they say that a template is meant.

## Coming Up With The Solution

### Example 1: the line goes round

Take a ward of 2 beds. Admit 5 and 6: places 0 and 1 are used and the oldest is at place 0. Discharge gives 5 and the oldest moves to place 1. Admit 8: it goes to `(1 + 1) % 2`, which is place 0, the bed that just became free. The next two discharges give 6 and then 8.

**Why this example?** the array place of a new patient is not the same as the count of patients.

### Brute force

Keep a `vector` and erase its first element at each discharge. It is correct, but every erase shifts the rest. With at most 4 beds that costs little; for a large ward it would be slow.

### Optimal

Write the two parameters with defaults: `class T = int` and `int N = 4`. `N` is known while compiling, so `T bed[N]` is a normal array inside the object. Keep `head`, the place of the oldest patient, and `used`, the count. A new patient goes to `(head + used) % N`, and a discharge moves `head` one step ahead.

## Writing The Solution

Make one `Ward`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(N).

Common mistake: writing the number 4 inside the class where `N` belongs; then the ward with 2 beds behaves like a ward with 4.

**Defaults fill in only what the user of the template leaves out.**
