## Problem

**Run auctions in which the house bids for people, and keep bidding, time and messages apart.**

```text
Input                        Output
10 5                         ok
open pot 80 100 30 flat 10   ok
bid pot bina 100             110
next pot                     outbid pot bina 110
auto pot anil 150            ok
bid pot chand 115            low
price pot                    110
leader pot                   anil
time 30                      closed
bid pot chand 200            sold pot anil 110
close                        1
```

bina leads with 100. anil's limit is 150, but 110 is enough, so 110 is the price. After minute 30 no bid counts, and 110 is over the reserve.

## Understand The Problem

- A limit is a permission, not a bid. Only `next` is ever bid.
- `next` depends on the price of this moment, so ask the rule each time.
- The end is a fact of one auction that can move; the clock belongs to the house.

> **Note:** Clock and watcher are handed in. So a test can set the time and read the messages.

## Coming Up With The Solution

### Example 1: a cricket bat with step 5

Start 20. anil sets the limit 40 and leads with 20. bina sets 33: 25 for bina, 30 for anil, and bina would need 35. anil led before and leads now, so nobody is told.

**Why this example?** Two raises happen in one call, and still there is no message.

### Brute force

Keep prices, limits, ends and leaders in maps of one class. Each method checks the time, bids and prints. `bid` and `autoBid` repeat each other, and a change of one is forgotten in the other.

### Optimal

`Auction` holds the rules of bidding and repeats one question: who answers next? `AuctionHouse` wraps every change in the same frame: look at the clock, remember the leader, let the auction work, then send the message and move the end. Both `bid` and `autoBid` go through it.

```text
  «interface» Clock <------ AuctionHouse ------> «interface» Watcher
       now()             open, bid, autoBid         outbid, sold,
                         stop, closeEnded, ...      unsold
                                | 0..*
                                v
                             Auction ----------> «interface» StepRule
                       price, leader, end           step(price)
                       line of (name, limit)         ^        ^
                       bid, autoBid, stop        FlatStep  PercentStep
                                                  (both the program's)
```

## Writing The Solution

Make one `AuctionHouse`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r · b) for a call with r raises and b bidders in the line and the extra space is O(n).

Common mistake: Calling the watcher inside the loop of answers. People then hear that they were outbid while they are leading again when the call ends.

**Finish the change first, then tell the others about it.**
