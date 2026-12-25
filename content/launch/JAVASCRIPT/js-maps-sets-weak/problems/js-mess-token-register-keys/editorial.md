## Problem

**How do you count plates for keys that may be any number or any word?**

```text
Input        Output
4            1
add s ravi   2
add s ravi   0
ask n 5      1
size
```

`ravi` is added twice, so the answers are 1 and 2. The number `5` has nothing, and only one key exists.

## Understand The Problem

- The number `7` and the text `7` must have separate counts.
- A text key can be a word that plain objects already use.

> **Note:** asking about a key must not add it.

## Coming Up With The Solution

### Example 1: a student called constructor

Take `ask s constructor` on an empty register. With `const plates = {}` the lookup `plates["constructor"]` finds a built-in function, so the answer is a strange text in place of `0`. A `Map` has no such entry and `get` gives `undefined`, which `?? 0` turns into `0`.

**Why this example?** one ordinary word is enough to break the object.

### Brute force

Keep an array of `[key, count]` pairs and search it with `===`. It is correct, but each operation walks the whole array, which can mean about 10^8 comparisons in the worst case.

### Optimal

A `Map` compares keys without changing their type, so `7` and `"7"` stay apart. It holds only what you `set`, so no word is special. `get` and `set` take constant time on average, and `size` already counts the different keys. `add` reads the old count with `?? 0`, adds one and stores it.

## Writing The Solution

Read the input, call `makeRegister`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(n).

Common mistake: using `{}` as a dictionary for words that come from a user.

**When the keys come from outside, reach for `Map`.**
