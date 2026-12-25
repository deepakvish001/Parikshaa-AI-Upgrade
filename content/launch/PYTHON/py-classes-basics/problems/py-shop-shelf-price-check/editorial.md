## Problem

**How can a class refuse bad numbers while the program still writes `shelf.price = x` like a plain attribute?**

```text
Input         Output
2 6           ok
new 1 20 10   bad
price 1 0     20 10 200
show 1        ok
sell 1 4      20 6 120
show 1        none
show 2
```

The shelf is built with price 20 and stock 10. Writing price 0 raises, so 20 stays and the value is 200. After 4 are sold the stock is 6 and the value 120. Place 2 was never built.

## Understand The Problem

- A refused write must not change anything.
- `value` is never stored by the program; it is asked from the two current numbers.
- `sell` is just a read of `stock` followed by a write, so the setter checks it too.

> **Note:** the constructor must refuse the same numbers as a later write.

## Coming Up With The Solution

### Example 1: a sale that is too big

Build a shelf with price 8 and stock 2. The command `sell 1 3` reads `stock`, gets 2, and writes -1. The setter sees that -1 is below 0 and raises before storing, so the stock is still 2 and the value is 16.

**Why this example?** the check lives in the setter, so even `-=` cannot slip past it.

### Brute force

Keep the price and stock as plain numbers and write an `if` before every change. It costs the same time, at most 5000 commands, but every new command needs the check again, and a missed one lets a bad number in.

### Optimal

A property turns reading and writing into method calls. The getter returns `_price`, the setter checks the range and only then stores it. Inside `__init__` we assign `self.price`, not `self._price`, so building uses the same check. `value` has a getter only, so Python itself raises `AttributeError` on a write, and it is computed fresh each time.

## Writing The Solution

Make one `Shelf`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(k).

Common mistake: saving `price * stock` in the constructor; the value is then old after the first change.

**Guard data where it is written, and compute what can be computed.**
