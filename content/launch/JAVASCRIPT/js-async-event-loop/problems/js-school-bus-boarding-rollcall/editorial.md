## Problem

**How do several children board at the same time, each writing lines at the right round?**

```text
Input    Output
2 2      asha steps in
asha 1   ravi steps in
ravi 0   doors shut
         horn 1
         asha bag 1
         ravi seated
         horn 2
         asha seated
```

Both calls write `steps in` before the program writes `doors shut`. Asha stops at her `await`; Ravi has no bag and returns at once. In the first round the horn sounds, Asha writes her bag line and Ravi's string is written.

## Understand The Problem

- The call itself writes the first line: nothing may be awaited before it.
- One `await null` is one round; a bag line comes only after its round.

> **Note:** returning a string needs no `await`; an extra one costs a whole round.

## Coming Up With The Solution

### Example 1: two children and no horn

Take `kabir` with 1 bag and `tara` with 2. The calls write both `steps in` lines and both stop at `await null`. After the doors shut, Kabir writes bag 1 and returns. Tara writes bag 1 and stops again. Then Kabir's string is written, then Tara writes bag 2 and returns, and her string comes last.

**Why this example?** it shows the two functions taking turns at every `await`.

### Brute force

Writing all lines of one child without any pause is the simplest code, but then the lines come out child by child during the calls, and even before `doors shut`. That is not boarding at the same time.

### Optimal

An `async` function starts immediately. Write the first line, then loop over the bags with `await null` before each line. Each `await` puts the rest of the function at the back of the microtask queue, so the children and the horn take turns. A plain `return` resolves the promise at once, and the program's `then` writes the string one turn later.

## Writing The Solution

Read the input, call `boardBus`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total bags) and the extra space is O(n).

Common mistake: writing the line before the `await`; the first bag then appears during the call.

**Async code is normal code until the first await.**
