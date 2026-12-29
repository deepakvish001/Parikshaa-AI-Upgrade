## Problem

**Let many kinds of offers compete on a bill, with one place that chooses.**

```text
Input                                 Output
6                                     total:170 three-two:30 pens-half:10 pay:130
put soap 30 5
put pen 10 2
free daily three-two soap 2 1
percent daily soap-ten soap 10
percent stationery pens-half pen 50
bill
```

Soap costs 150 and the pens 20. In `daily` the free soap (30) beats 10 % (15). The pens save 10 in another group, so 130 is left.

## Understand The Problem

- An offer knows its own rule and nothing of the other offers.
- The desk knows groups, ties and the cut, and nothing of soap or percent.
- `BasketView` has no `put` and no `take`: an offer can look but not change.

> **Note:** A pair or a free unit is only another way to answer the same question: how much is saved?

## Coming Up With The Solution

### Example 1: a stationery shop before the exams

A basket holds 4 notebooks at 25, together 100. In the group `books` one offer gives 3 + 1 and saves 25, another 20 % and saves 20: 25 counts. The group `card` takes 90 off, but 75 is left, so 75 is shown and 0 is paid.

**Why this example?** The cut keeps the bill honest: the total minus the lines is always what is paid.

### Brute force

Store the numbers of all offers in the desk and work them out in a chain of `if`s. Each new kind makes that method longer, and the program's `BigBasket` never gets a turn.

### Optimal

Each kind is a class with `saving`. The desk keeps a list for each group and asks all of them when a bill is made. It takes the largest, the first on a tie, cuts it to what is left and goes on. No saving is stored, because the next basket is another one.

```text
   «interface»            «interface»
    BasketView <--------- Offer  <------------- OfferDesk
 count, price,   asks   name, saving   0..*    addOffer, endOffer
 total                    ^                    bill
     ^                    |                    (offers by group)
     |                    +-- FreeUnits
   Basket                 +-- ItemPercent
  put, take               +-- PairPrice
                          +-- BigBasket (the program's)
```

## Writing The Solution

Make one `OfferDesk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(f) for a bill with f offers and the extra space is O(f + i) for i items.

Common mistake: Cutting only the final payment at 0. The lines then show savings that were never given.

**Offers answer, the desk chooses.**
