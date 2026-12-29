## Problem

**Match every new order with the waiting ones by price and place, on the terms it brings.**

```text
Input                Output
10                   0
sell s1 100 5 stay   0
sell s2 100 4 stay   0
sell s3 102 6 stay   7
buy b1 100 7 stay    100:2 102:6
asks                 0
buy b2 99 3 stay     2
buy b3 100 5 now     99:3
bids                 0
left s2              b1:s1:100:5 b1:s2:100:2 b3:s2:100:2
tape
```

`b1` trades with `s1` and then `s2`, both at 100. `b3` finds 2 shares and drops the rest. The tape holds the three trades in order.

## Understand The Problem

- The terms are asked twice: before the first trade, and about the rest.
- The order that waited sets the price, so a newcomer may pay less than he offered.
- A larger quantity costs the place in the queue; a smaller one does not.

> **Note:** In the round, write the matching method first; everything else hangs on it.

## Coming Up With The Solution

### Example 1: a school market for one kind of card

Sellers wait with 2 cards at 30 and 4 at 32. A buyer offers 32 for 5 cards. He takes 2 at 30 and 3 at 32, and one card at 32 is left.

**Why this example?** One order meets two prices and pays each seller's own.

### Brute force

Write `buy`, copy it to `sell` and turn every sign round, with an `if` for each kind of terms. It can pass, but every later rule must be written twice, and terms from outside have no place.

### Optimal

`Side` keeps its orders in the order of trading and knows its direction. The book has two of them. One private method finds the accepted orders, asks the terms, trades from the front and lets the rest wait or drops it. `buy` and `sell` are one line each. A change to a larger quantity is taking out and adding again, so the rule about the place is written once.

```text
     «interface»                         «interface»
       Terms <---------- OrderBook --------> Tape
   mayStart, restWaits   buy, sell, left,   trade(...)
     ^   ^   ^   ^       cancel, change,       ^
     |   |   |   |       bids, asks          Paper
     |   |   |  AtLeast       |          (the program's)
     |   | AllNow (program's) | 2
     | NowOnly              Side -------> Order
    Stay                    direction,    id, price, left
                            orders in the    0..*
                            order of trading
```

## Writing The Solution

Make one `OrderBook`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) for a call and the extra space is O(n).

Common mistake: Asking which class the terms are. The three known ones work, and the first order with other terms is treated wrongly.

**When two halves differ only in direction, make the direction a value.**
