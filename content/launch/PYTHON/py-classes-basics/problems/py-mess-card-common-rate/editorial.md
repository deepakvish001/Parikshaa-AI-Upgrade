## Problem

**Write a mess card that uses a rate shared by all cards unless the card has a rate of its own.**

```text
Input    Output
2 5      40
asha     asha 1 40
ravi     ravi 1 10
E 1
E 2
O 2 10
R 40
B 1
```

Both students eat one plate. Ravi gets the special rate 10, then the common rate rises to 40. So Asha's bill is 40 and Ravi's is 10.

## Understand The Problem

- The common rate is changed through the class, a special rate through one object.
- A bill uses the rate of this moment, not the rate of the day the plate was eaten.
- Removing a special rate brings the common one back.

> **Note:** a special rate of `0` is still a special rate.

## Coming Up With The Solution

### Example 1: given and taken back

Make one card and let it eat two plates. The bill is 60. Run `card.rate = 12`: the card now has its own `rate` and the bill is 24. Run `MessCard.rate = 50`: the bill stays 24, because the card's own value is found first. Remove the card's value and the bill becomes 100.

**Why this example?** it shows both the hiding and the return of the class attribute.

### Brute force

Keep a variable for the common rate and a dictionary of special rates, and choose between them in an `if`. It works, but it builds by hand what Python does on its own when it looks up an attribute.

### Optimal

A name written in the class body is a class attribute. There is one copy of it. Reading `self.rate` looks in the object first and then in the class. Assigning `card.rate = x` creates an attribute on that object only, which hides the shared one. So the class needs `rate = 30` in its body, `name` and `plates` on `self`, and a `bill` that reads `self.rate`.

## Writing The Solution

Make one `MessCard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: setting `self.rate = 30` in `__init__`. Every card then has its own copy from birth, and a change of the common rate reaches nobody.

**Shared values belong in the class body, personal ones on `self`.**
