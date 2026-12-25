## Problem

**Which two functions join many one-number functions into one, in the two possible orders?**

```text
Input           Output
3 2             18 27
add 5           8
mul 3
div 2
P 2 0 1 2 1 4
C 2 0 1 1 1
```

The same two machines give 18 in the pipe and 8 in the composed line for the input 1, because the order of the work is different.

## Understand The Problem

- A line is only built by your function; the numbers come later, possibly many times.
- A finished line is a normal function, so it can be a part of another line with no extra code.

> **Note:** with an empty list the number must come back unchanged.

## Coming Up With The Solution

### Example 1: a line inside a line

Take A = `add 2` and B = `mul 10`. `pipe(A, B)` turns 3 into 50. `compose(A, B)` turns 3 into 32. Now `pipe` of the first line and then A turns 3 into 52: the outer line does not care that its first part is itself a line.

**Why this example?** every part has the same shape, one number in and one number out.

### Brute force

Keep the list of machine numbers for each line and loop over it in the calling code, opening inner lines yourself. It works, but every caller has to know how a line is built.

### Optimal

`pipe` returns `(x) => fns.reduce((value, f) => f(value), x)`. The rest parameter `fns` is an array that the arrow function keeps through its closure. `compose` is the same with `reduceRight`, which walks from the end without changing the array. The start value `x` makes the empty case right without any `if`.

## Writing The Solution

Read the input, call `pipe`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * t * L) for lines of L machines and the extra space is O(q * k).

Common mistake: writing `fns.reverse()` inside the returned function; it changes the kept array, so the second use runs in the other order.

**Join functions once, keep the list unchanged, and use the result as often as you like.**
