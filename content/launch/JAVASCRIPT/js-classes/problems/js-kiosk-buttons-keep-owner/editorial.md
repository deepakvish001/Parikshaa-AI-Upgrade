## Problem

**How do methods keep their object when they are taken off it, and still respect a subclass?**

```text
Input               Output
2 5                 sold 4 left 6
K east 10           sold 3 left 3
K west 5            west sold 0 left 5
take 1 sell
press 1 4
borrow 1 2 3
direct 2 report 1
take 1 report
```

Button 1 is the `sell` of `east`. Borrowing it for `west` changes nothing about its owner.

## Understand The Problem

- `map` calls the function with the item, its index and the array, and with no `this`.
- `Premium` is written for you and only overrides `sell`.

> **Note:** `call` cannot change the `this` of a bound function.

## Coming Up With The Solution

### Example 1: a button pressed alone

A kiosk `hill` has 8 seats. Store its `refund` in a variable and sell 3 by a direct call. Pressing the variable with 1 must answer `back 1 left 6`, although nothing stands before the call.

**Why this example?** the object has to travel with the function.

### Brute force

Wrap every use in an arrow function such as `(k) => kiosk.sell(k)`. It works, but here the program takes the method itself, so the class must protect itself.

### Optimal

In the constructor write `this.sell = this.sell.bind(this)` and the same for the other two. `this.sell` is found through the prototype chain, so for a Premium kiosk the override is the one bound, and its `super.sell` still works.

## Writing The Solution

Make one `Kiosk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(n).

Common mistake: writing `sell = (k) => ...` as a field. The field sits on the object and hides the `sell` of the subclass.

**Bind the method the object really has, not the one written in your class.**
