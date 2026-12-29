## Problem

**Offer `pay` in rupees and words on top of a class that speaks paise, digits and codes.**

```text
Input            Output
6                paid
shop tea 300     no-money
pay tea o1 125   bad-amount
pay tea o2 200   paid
pay tea o3 0     300
pay tea o2 175
collected tea
```

125 is paid, 200 is more than what is left, 0 never leaves the adapter, and 175 fits. The sum counts the two that were paid.

## Understand The Problem

- The caller gives rupees and gets a word. It never sees a code or a zero in front.
- `91` means nothing happened, so asking again is safe.
- Any code that nobody listed must still become a word: `failed`.

> **Note:** An adapter changes more than names here. It changes the unit, the form, the order of the values and the answers.

## Coming Up With The Solution

### Example 1: a school canteen

A gateway is busy once. `pay` with 40 sends `00004000`, hears `91`, sends it again and hears `00`. The word is `paid` and `collected()` is 40. The same order again gives `94`, the word `already-paid`, and the sum stays 40.

**Why this example?** It shows that the number of calls and the sum are two different things.

### Brute force

Let each part of the shop call `doTxn`. The digits, the three tries and the code list are then written many times, and one of them forgets the zeros.

### Optimal

Refuse a bad amount first. Make the 8 digits once, call up to three times while the code is `91`, add on `00`, and look the code up in a table with `failed` for the rest. The sum is a field of the object, so each shop has its own.

```text
   the shop -------> «interface» Payments
                     pay(order, rupees)
                     collected()
                          ^
                          |
                    GatewayPayments
                          |  holds one
                          v
                     OldGateway
                     doTxn("00012500", order) -> "00", "51", ...
```

## Writing The Solution

Make one `GatewayPayments`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a payment and the extra space is O(1).

Common mistake: Giving an unknown code back as it is. It looks honest, but now every caller has to know the old class again.

**No word of the old class should pass through its adapter.**
