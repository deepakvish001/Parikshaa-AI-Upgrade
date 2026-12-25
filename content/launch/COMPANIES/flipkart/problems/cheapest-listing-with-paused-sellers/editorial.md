## Problem

**Run the commands and, for each BUY, sell the cheapest listing of an open seller.**

```text
Input      Output
9          3 45
ADD 1 50   2 40
ADD 2 40   1 50
ADD 1 45   -1
PAUSE 2
BUY
RESUME 2
BUY
BUY
BUY
```

Seller 2 is paused at the first BUY, so its price 40 cannot be used and listing 3 at 45 is sold. After RESUME listing 2 comes back and is sold at 40.

## Understand The Problem

- A listing number is given by the order of `ADD` commands.
- A price change affects only that listing, and only while it is unsold.
- A pause hides all listings of one seller, but it removes none of them.

> **Note:** The usual trick is to leave old entries in a heap and throw them away when they reach the top. That is right for sold listings and old prices, but wrong for paused ones.

## Coming Up With The Solution

### Example 1: one shop closes and opens again

Seller 3 adds a listing at 9 and seller 8 adds one at 12. Seller 3 pauses, so a BUY sells the listing at 12. Seller 3 resumes, and the next BUY sells the listing at 9. A single heap that dropped the 9 during the pause would now answer -1.

**Why this example?** It is the smallest case where throwing away a paused entry gives a wrong answer.

### Brute force

On every BUY look through all listings. With 50000 listings and 50000 BUY commands that is 2.5 billion checks. Setting paused entries aside and pushing them back is just as slow when a big shop is paused.

### Optimal

Give each seller its own min-heap of (price, number). Keep one common min-heap of candidates. After any change to a seller, clean the top of its heap and, if the seller is open, push that top into the common heap. On BUY, pop the common heap until the entry is unsold, has the current price, belongs to an open seller and is still that seller's top. A paused seller's candidate may be thrown away, because RESUME pushes it again. Each command adds at most a few entries.

## Writing The Solution

Read the input, call `runStore`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cheapest-listing-with-paused-s-run]]

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: offering nothing on RESUME, so the whole shop stays invisible.

**Throw away only what you can create again.**
