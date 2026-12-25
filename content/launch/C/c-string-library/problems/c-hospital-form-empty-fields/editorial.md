## Problem

**How do you cut a line at every bar so that a blank box stays a field of its own?**

```text
Input              Output
1                  3 [Ravi][34][Ward B]
<Ravi|34|Ward B>
```

The form has two bars, so it has three fields: a name, an age and a ward. Nothing is blank here.

## Understand The Problem

- The number of fields is always the number of bars plus one.
- An empty field is a valid pointer to a `'\0'`, so it prints as `[]`.

> **Note:** the fields live inside `line`; nothing is copied.

## Coming Up With The Solution

### Example 1: a blank box at each end

Take `|x|`. The search from the start finds a bar at once: it becomes `'\0'` and field 0 is empty. The next start is `x`; its search finds the second bar, so field 1 is `x`. The next start is the end of the line. No bar is found, the loop stops, and the line after the loop stores an empty field 2.

**Why this example?** both blank boxes are kept, and the last one exists only because of the line after the loop.

### Brute force

For field number `f`, walk from the start and count `f` bars. It is correct, but every field walks the line again. With 200000 bars that is about twenty thousand million steps.

### Optimal

Keep a pointer `start` to the field you are in. `strchr(start, '|')` gives the next bar. Write `'\0'` there, store `start`, and continue one past the bar. When no bar is left, `start` is the last field, so store it too. `strtok` cannot do this job: it skips separators that stand together.

## Writing The Solution

Read the input, call `split_fields`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(length) and the extra space is O(1).

Common mistake: using `strtok`, or storing the last field only when it has characters.

**One bar, one cut; then add the field that is left.**
