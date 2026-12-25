## Problem

**How do you make an object whose key is chosen at run time and whose plates always match its money?**

```text
Input        Output
lunch 40 3   100 2 0
top 100      100 2 1
top -20      39 0 1
put 39
```

100 rupees buy 2 plates of 40. The negative top up is refused and counted. Setting the money to 39 directly must give 0 plates at once.

## Understand The Problem

- The key is the text inside `name`, not the word `name`.
- The money can change without going through `topup`.

> **Note:** a getter is read like a property, without brackets, and a setter runs on assignment.

## Coming Up With The Solution

### Example 1: a tea card

Call `makeCard("tea", 6)`. The object has the key `tea` with 0. Writing `card.topup = 15` runs the setter and `tea` becomes 15; `plates` is now 2. Then `card.tea = 5` changes the money without any setter, and reading `plates` computes 0.

**Why this example?** the second change skips `topup`, which is where a stored count would go stale.

### Brute force

Keep a `plates` number and update it wherever the money changes. That works only for changes you can see, and a direct write to the money is not one of them.

### Optimal

Write `[name]: 0` so the key comes from the variable. Define `get plates()` to divide `this[name]` by `price` and floor it. Define `set topup(x)` to add only positive amounts and count the others.

## Writing The Solution

Read the input, call `makeCard`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per step and the extra space is O(1).

Common mistake: writing `name: 0`, which creates a key called `name`, or storing the plates when you should compute them.

**Compute what depends on other values, and guard writes with a setter.**
