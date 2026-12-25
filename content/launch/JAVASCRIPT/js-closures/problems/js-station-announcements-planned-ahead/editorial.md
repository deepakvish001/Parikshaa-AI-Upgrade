## Problem

**How do you store functions now that will say the right numbers later?**

```text
Input         Output
2 1           5 11 3 1/2 1
11 5 2 10 3   8 22 4 1/1 3
22 8 1 1 4    15 11 6 2/2 2
15 1 6
```

Train 11 gets serials 1 and 2, and train 22 gets serial 3. By minute, the order spoken is 1, 3, 2. The change at minute 15 comes before the second call of train 11, so that call names platform 6.

## Understand The Problem

- All stored functions run after `planAnnouncements` has returned.
- `call` and `serial` are fixed while planning.
- `platform` is not fixed: it is read when the function runs.

> **Note:** a closure keeps the variable itself, not a photo of its value.

## Coming Up With The Solution

### Example 1: three calls of one train

A train starts at minute 2 with `gap` 4 and three calls. The loop stores functions for minutes 2, 6 and 10, with `k` equal to 0, 1 and 2. With `let`, each turn of the loop has its own `k`, so they say 1, 2 and 3. With `var` there is one `k`, equal to 3 at the end, and all of them would say 4.

**Why this example?** the same loop gives two different answers, only because of how `k` is declared.

### Brute force

Build a list of all announcements, sort it by minute, and for each one search every earlier change to find the platform. With 10000 announcements and 1000 changes that is ten million checks.

### Optimal

There are three kinds of values here. The call number needs a fresh variable on every turn, which `let` in the loop head gives. The serial is a counter that lives outside the loop and keeps changing, so copy it into a `const` inside the loop before the function is made. The platform must be the newest one, so do not copy it: keep the `train` object and read `train.platform` inside the stored function.

## Writing The Solution

Read the input, call `planAnnouncements`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(t) and the extra space is O(t).

Common mistake: copying everything while planning, the platform too. Then a platform change is never announced.

**Copy what must stay as it was, and read late what must be fresh.**
