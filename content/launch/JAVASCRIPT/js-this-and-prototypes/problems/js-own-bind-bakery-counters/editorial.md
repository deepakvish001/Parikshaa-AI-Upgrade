## Problem

**How do you make a function that will always bill one counter, with some items already filled in?**

```text
Input           Output
2 3             1 1 50 2 1250
bind 0 1 1 40   1 2 90 1 40
run 1 1 10
give 1 2 0
```

The button holds counter 1 and price 40. Called with 10 it bills 40 and 10. Placed on counter 2 it still bills counter 1.

## Understand The Problem

- `bind` only builds a function; nothing is billed yet.
- A second binding adds items but cannot change the counter.

> **Note:** the preset list is shared by all uses of the button.

## Coming Up With The Solution

### Example 1: two bindings and two calls

Bind `bill` to counter 3 with 2, then bind that button to counter 1 with 8. Calling the second button with 5 runs the second wrapper, which calls the first button with 8 and 5 and `this` counter 1. The first wrapper throws that `this` away and calls `bill` on counter 3 with 2, 8, 5.

**Why this example?** it shows why the first counter wins and the items keep their order.

### Brute force

Keep a table with each button's counter and whole item list. It gives right numbers but is not a function that can be handed to another object.

### Optimal

Inside `myBind`, `this` is the function being bound, so save it. Return a new function that uses the saved counter and ignores its own `this`. It calls `original.apply(counter, preset.concat(later))`. `concat` makes a new array, so `preset` never grows. Binding a button again needs no extra code: the outer wrapper calls the inner one, and the inner one fixes `this`.

## Writing The Solution

Read the input, call `myBind`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total items per call) and the extra space is O(total preset items).

Common mistake: pushing the new items into `preset`, so the second use still carries the first order's items.

**`bind` is a closure: keep the function, the `this` and the preset items, and never change them.**
