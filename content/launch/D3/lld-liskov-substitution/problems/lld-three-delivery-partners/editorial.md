## Problem

**Make three partners keep one promise, so that the dispatcher needs no special case.**

```text
Input                Output
7                    30
partner raju cycle   sky
partner sky drone    raju
quote sky 450 20     16
send p1 450 20       yes
send p2 450 3
quote raju 450 3
cancel p1
```

For 20 km the drone's 30 beats the cycle's 50. For 3 km the cycle's 16 beats the drone's 30.

## Understand The Problem

- The old cycle and van ask for more than the promise: they refuse some weights.
- The old drone gives back less: paise, a 0, and half of the money at a cancellation. The old van books an id twice.
- All of this compiles. Only a test against the promise finds it.

> **Note:** A child may accept more and promise more than its parent, never less.

## Coming Up With The Solution

### Example 1: a sweet shop before Diwali

A box of 6000 grams goes 4 km. The cycle needs two trips of 18, so 36. The van takes 60 + 4 + 24 = 88, the drone 8550 paise, so 86. The cycle gets it.

**Why this example?** The parcel is too heavy for one trip, and the caller does not notice.

### Brute force

Teach the dispatcher the habits of each partner. It then has an `if` for each class, and the next caller, a price list or an app, sends 6 kg with the cycle and crashes.

### Optimal

Translate the limits inside each partner: more trips, a least weight, rounded rupees. The books are equal for all, so `LedgerPartner` keeps them once and asks the child only for `quote`. `Dispatcher` compares numbers and remembers which partner has which id.

```text
  Dispatcher ----------------> «interface» Partner
  addPartner, send     0..*    quote, book, cancel, due
  cancel, total                   ^              ^
  id -> partner                   |              |
                          LedgerPartner       Walker
                          id -> price      (the program's)
                          book, cancel, due
                            ^     ^     ^
                            |     |     |
              CyclePartner -+     |     +- DronePartner
              quote          VanPartner    quote
                             quote
```

## Writing The Solution

Make one `Dispatcher`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(p) for a parcel and the extra space is O(b).

Common mistake: Returning 0 or -1 for "not possible". A caller who looks for the lowest price will choose exactly that one.

**Take every input the parent takes, and give back nothing it would not give.**
