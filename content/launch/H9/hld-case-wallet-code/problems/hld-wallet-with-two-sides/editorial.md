## Problem

**Move money between accounts so that the sum of all balances is always 0, each request counts once, and any past day can be explained.**

```text
Input                     Output
9                         p1 done
1000 20                   p2 done
pay p1 1 bank asha 1000   p2 done
pay p2 1 asha ravi 250    r1 done
pay p2 1 asha ravi 250    ravi 147
refund r1 2 p2 100        asha 0 p1:+1000 p2:-250
balance ravi              asha 750 r1:+100
page asha 1               total 0
page asha 2
check
```

`p2` moves 250 from `asha`: 245 to `ravi` and 5 to `market`. The repeat finds its key used up. The refund of 100 takes 98 from `ravi` and 2 from `market`.

## Understand The Problem

- Every move is a list of changes whose sum is 0.
- A refund is a new move. The old payment is never changed or removed.
- A key is used up only when money moved.

> **Note:** The limit counts payments only, so a refund on the same day makes no new room.

## Coming Up With The Solution

### Example 1: a fee that comes back in parts

A payment of 40 has a fee of 3. After a refund of 15 the market must have returned 3 * 15 // 40 = 1. After 15 more it must have returned 3 * 30 // 40 = 2, so it gives 1. The last 10 bring the sum to 3, so it gives 1 again.

**Why this example?** Rounding each part by itself gives 1, 1 and 0. The market would keep a paisa that belongs to the seller.

### Brute force

Keep the done requests and add them all up for each question. With 3000 lines that still works; an account with years of entries would be far too slow.

### Optimal

Let one method write. It takes the key and all changes, adds an entry to each account together with the balance after it, and changes the stored balance. In a real system this is one database transaction. The entries are the truth. The balance makes the first screen fast, and the balance in each entry lets `page` find the start of a day by a binary search.

## Writing The Solution

Make one `Ledger`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a request and a balance, O(log n) and the day's lines for a page and the extra space is O(n) entries.

Common mistake: Changing the balances in several places. Sooner or later one of them forgets a side, as when a refund returns the full amount but nobody takes the fee back from the market.

**Write entries that sum to 0, and let every balance follow from them.**
