## Problem

**How do you write `call` and `apply` yourself and leave the object exactly as it was?**

```text
Input               Output
2 3                 115 115 - 1
100 0               30 30 - 1
50 0                0 115 - 1
call add 1 2 10 5
apply take 2 1 20
apply count 1 0
```

Account 1 has 100 and receives 10 and 5, so it shows 115. Account 2 pays 20 and keeps 30. A `null` list means `count` gets nothing and returns 0.

## Understand The Problem

- `myCall` receives separate arguments, `myApply` receives one array or `null`.
- The number of fields at the end of a line shows whether you left something behind.

> **Note:** a withdrawal that throws still has to clean up.

## Coming Up With The Solution

### Example 1: borrowing a counter function

Take an account with balance 8 and `fn` 3, and call `take.myCall(account, 9)`. A new symbol `key` is made and `account[key] = take`. The line `account[key](9)` is a method call, so `this` is the account. Since 9 is more than 8, `take` throws. The `finally` block deletes `account[key]`, then the error goes on to the caller. The account again has two fields, and `fn` is still 3.

**Why this example?** it shows both traps at once: a field that must not be overwritten and an error in the middle.

### Brute force

Do each job by hand on the account. The numbers are right, but it is not a way to run any function with a chosen `this`.

### Optimal

In JavaScript, `this` is set by how a function is called. In `obj.f()` it is `obj`. So attach the function to the object, call it that way and remove it. A `Symbol()` key is different from every existing name, so nothing is overwritten. `finally` runs after a return and after a throw. `myApply` does the same with the array spread into arguments, using `list || []` for `null`.

## Writing The Solution

Read the input, call `myCall`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total k) and the extra space is O(k).

Common mistake: using a plain name such as `fn` as the key: an account that already has `fn` loses it.

**A method call sets `this`; borrow with a Symbol and always give back.**
