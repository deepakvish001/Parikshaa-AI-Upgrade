## Problem

**How do you keep a map that holds only children with coupons, through four kinds of request?**

```text
Input              Output
6                  3 1
give asha 3        0 1
held ravi          yes 1
pass asha ravi 3   -1 1
spend ravi 5       0 0
spend ravi 3       0 0
held asha
```

Asking about ravi leaves the book alone. Passing all of Asha's coupons removes her and adds him. Ravi then fails to spend 5 and succeeds with 3, which empties the book.

## Understand The Problem

- The printed size shows every name that should not be there.
- A refused request leaves the book exactly as it was.

> **Note:** a pass to oneself must keep the same balance.

## Coming Up With The Solution

### Example 1: the last coupons

Give `om` 2 coupons. `spend om 3` is refused. `pass om om 2` removes `om` and then adds him with 2 again. `spend om 2` returns 0 and erases the name, so the size is 0.

**Why this example?** it shows the refusal, the self pass and the erase.

### Brute force

Keep a vector of name and number pairs and scan it for each request. With 2000 requests and 2000 names this is a few million string comparisons, and removal needs more code.

### Optimal

`book[name]` creates the key when it is missing, so use it only in `give`, where a key is wanted. Elsewhere write the lookup inside the `if`: `if (auto it = book.find(name); it != book.end())`. The iterator is then visible only where it is valid. In `spend` erase through the iterator when nothing is left. `passCoupons` first spends, stops if that fails, and only then gives, so the receiver is never added for a refused pass.

## Writing The Solution

Read the input, call `passCoupons`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log names) and the extra space is O(names).

Common mistake: reading a balance with `book[name]`: the answer is right, but a child with zero coupons now sits in the map.

**Find first, in the `if` itself, and create a key only when you mean to.**
