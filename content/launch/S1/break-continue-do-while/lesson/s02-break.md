`break` ends the loop **at once**: the rest of the body is skipped, and the program goes to the first line after the loop.

Example 1 finds the smallest divisor of n bigger than 1. It tries d = 2, 3, 4 and stops at the first d that divides n. For n = 91:

| d | 91 % d | what happens |
|---|---|---|
| 2 | 1 | go on |
| 3 | 1 | go on |
| 4 | 3 | go on |
| 5 | 1 | go on |
| 6 | 1 | go on |
| 7 | 0 | `break` |

It prints 7 after 6 rounds, not after 90. Two details matter:

- `d` is declared **before** the loop, so we can print it after the loop. One declared inside `for (int d = 2; ...)` disappears when the loop ends.
- If n is prime, no `break` happens. The loop ends normally with d = n, and n is printed, which is right.

A common shape is `while (true)` with a `break` inside: the `break` is the only way out. It fits when the stopping test sits in the middle of the body, as in the hands-on task.

`break` leaves **only the loop it is written in**. With a loop inside another, a `break` in the inner loop stops only the inner one. Loops inside loops are the next chapter.
