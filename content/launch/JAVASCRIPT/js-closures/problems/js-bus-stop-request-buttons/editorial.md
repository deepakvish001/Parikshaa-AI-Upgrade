## Problem

**How do you make functions in a loop so that each one keeps its own seat and count?**

```text
Input          Output
2 3            1 chowk 1
chowk bazaar   2 bazaar 1
1              1 chowk 2
2
1
```

Seat 1 is pressed first and third, so it shows `1` and then `2`. Seat 2 is pressed once and shows `1`.

## Understand The Problem

- The presses happen after all buttons are made.
- A count belongs to a seat, not to a stop name.
- Seats are numbered from `1`, array places from `0`.

> **Note:** a closure remembers the variable itself, not the value it had when the function was made.

## Coming Up With The Solution

### Example 1: three seats and one shared index

Loop over three stops with `var i`. All three functions point to the same `i`. When the loop ends, `i` is `3`. Press the first button: it reads `stops[3]`, which does not exist, and reports seat `4`. With `let i`, the first function keeps an `i` equal to `0` and reports seat `1`.

**Why this example?** the three-seat case shows that the wrong seat number is the final value of the loop variable.

### Brute force

Keep an array of counts and let each press look up the seat number passed to it. It is fast, but then the button needs to be told its seat, and it has to remember that itself.

### Optimal

A `for` loop written with `let` gives each round a new copy of `i`. A variable declared with `let` inside the body is also new in each round. So declare `let times = 0` inside the loop and push a function that increases `times` and builds the text from `i`, `stops[i]` and `times`. Each function now holds its own two variables until the program ends. Making the buttons costs one pass, and every press costs one step.

## Writing The Solution

Read the input, call `makeButtons`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: writing `var` for the loop variable or for the counter, so one variable serves every button.

**In a loop that makes functions, give every round its own variables.**
