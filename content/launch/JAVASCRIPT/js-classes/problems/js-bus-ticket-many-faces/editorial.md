## Problem

**How can one object give different values to text, number and plain `+` uses?**

```text
Input       Output
2 4         AB Rs 12.50
AB 1250     ABCD
CD 900      350
show 1      no
plate 1 2
diff 1 2
less 1 2
```

As text ticket 1 is `AB Rs 12.50`. The `+` of two tickets joins the codes, and `-` subtracts the fares.

## Understand The Problem

- The program never calls your conversion by name, except `toString()` for `raw`.
- The fare can change, so work out the answer at the time of the question.

> **Note:** `join` turns each item into text, so it also asks with the `"string"` hint.

## Coming Up With The Solution

### Example 1: one ticket in three places

Take a ticket `XY` of 305 paise. In a template it becomes `XY Rs 3.05`. In `t * 2` JavaScript wants a number and gets 305. In `"to " + t` it has no clear wish, so it gets `XY`.

**Why this example?** the same object gives three different answers.

### Brute force

Give the class methods like `label()` and `fare()` and call them by hand. That cannot work here, because the operators are already written in the program and they ask the object in their own way.

### Optimal

Write `[Symbol.toPrimitive](hint)`. Return the fare for `"number"`, the text for `"string"` and the code otherwise. JavaScript uses it before `valueOf` and `toString` in every conversion. A direct `t.toString()` is an ordinary method call, so write `toString` as well and let the string hint use it. Pad the paise to two digits.

## Writing The Solution

Make one `Ticket`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(n).

Common mistake: handling `"default"` like `"number"`, which makes `t + u` add the fares.

**`+` asks with the default hint, so decide it on purpose.**
