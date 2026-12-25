## Problem

**What does a gate program print when a macro repeats its argument and two statics are never reset?**

```text
Input    Output
3        2 20 1 0
0 5 30   5 20 6 3
         30 31 32 8
```

The first student has `x` 0: token 1 beats 0, so the macro calls `token()` once more and shows 2.

## Understand The Problem

- The argument that wins is evaluated twice, the other one only once.
- Both `t` and `steps` carry over from student to student.

> **Note:** this code is well defined, because `?:` finishes its test before it starts the chosen side.

## Coming Up With The Solution

### Example 1: a token that loses

Say four tokens are used and the next student has `x` 9. `token()` gives 5, which is not more than 9, so 9 is shown and no second call happens. Then `k` is 9: `9 > 20` fails, `k` becomes 10 and `top` is 20.

**Why this example?** a losing argument runs once, so the counters move by different amounts for different students.

### Brute force

Copy the program as it is. It gives the right lines, but in an interview you must say why, so expand each macro into an `if`.

### Optimal

`BIGGER(token(), x)` is one call to compare, plus one more call only when the first beat `x`; the shown value is that second token. `BIGGER(k++, 20)` compares the old `k`; if it wins, `top` gets the value `k` has then and `k` rises again. `halvings` adds the number of halvings of each `x` to one total that is never cleared.

## Writing The Solution

Read the input, call `gate`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * log x) and the extra space is O(1).

Common mistake: reading the macro as a function and calling each argument once.

**Never give a macro an argument that changes something.**
