## Problem

**Keep a balance and its story together, safe from the caller.**

```text
Input                Output
6                    refused
open b1 asha         ok
earn b1 50 gift      30
spend b1 80 kite     +50 gift 50, -20 sweets 30
spend b1 20 sweets
balance b1
history b1
```

The kite costs too much and leaves no line. The gift and the sweets leave two lines, ending in 50 and 30.

## Understand The Problem

- The balance and the lines always change together, never one without the other.
- `sendTo` is one `spend` here and one `earn` there. If the first is refused, the second never happens.
- Two notebooks may look the same inside and are still two things.

> **Note:** Equal means the same content; identical means the very same object.

## Coming Up With The Solution

### Example 1: a brother and sister with one savings tin each

Ravi has 40 and sends 15 to Meena, who has 5. His line is `-15 to_meena 25`, hers `+15 from_ravi 20`. Together they had 45 and still have 45.

**Why this example?** Each ledger writes its own line; neither touches the fields of the other.

### Brute force

Leave balance and list open and let the program change them. The code is short, but any place can now change one and forget the other, and whoever gets the list can empty it.

### Optimal

`earn` and `spend` are the only ways to move money, and each changes the balance and writes the line in one step. `sendTo` is built from these two and asks first whether `other` is the same object. `history()` copies the list, so a caller may do with it what he likes. The class defines no equality, so a map keeps every ledger apart, whatever is written in it.

```text
   the program ----------> Ledger  <----+
   id -> ledger      0..*  - owner      | sendTo(other)
   ledger -> label         - balance    |
                           - lines  ----+
                           + earn(amount, note)
                           + spend(amount, note)    -> true / false
                           + sendTo(other, amount)  -> true / false
                           + balance()
                           + history()              -> a copy of lines
```

## Writing The Solution

Make one `Ledger`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a change, O(h) for a history of h lines and the extra space is O(h).

Common mistake: Returning the list itself. The first answer is right, and the damage shows only in the second one, far from its cause.

**Give out copies of what you keep, and compare objects by identity when they are things and not values.**
