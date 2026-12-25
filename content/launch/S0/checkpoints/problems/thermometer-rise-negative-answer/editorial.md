## Problem

**Fix the program so it prints how many degrees the temperature rose.**

```text
Input   Output
22 31   Rise: 9 degrees
```

The morning was 22 and noon was 31, so the rise is 31 - 22 = 9.

## Understand The Problem

- `morning` is the earlier reading.
- `noon` is the later reading and is never smaller.
- The line has the words `Rise: ` and ` degrees` around the number.

> **Note:** The words in the starter are already right. Only the sum is wrong.

## Coming Up With The Solution

### Example 1: a winter day

On a day with 9 in the morning and 21 at noon, the starter works out 9 - 21 and shows a minus number. The right sum is 21 - 9 = 12.

**Why this example?** A minus sign in the output is a clue that the two numbers are in the wrong order.

### Brute force

You could count up from the morning reading one degree at a time until you reach noon. It works, but one subtraction is direct.

### Optimal

A rise is the new value minus the old value. So write `noon - morning` in place of `morning - noon`, and leave the print line as it is.

## Writing The Solution

The input is already read for you. Write the rest in place of the comment.

[[code-tabs]]

## Testing / Reflection

[[visual:thermometer-rise-negative-answ-run]]

The time complexity is O(1) and the extra space is O(1).

Common mistake: thinking that the order does not matter in a subtraction, as it does not in an addition.

**Later minus earlier gives the rise.**
