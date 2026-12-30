## Problem

**Read from the nearest cache whose copy is not older than what this server already knows.**

```text
Input                  Output
13                     anu asks database
2 10                   anu 50 v1
stock 0 okra 50        bala 50 v1
read 1 anu 1 okra      chitra 50 v1
answer 2 anu           dev asks database
read 3 bala 2 okra     dev 45 v2
stock 4 okra 45        esha 50 v1
read 5 chitra 1 okra   farid 45 v2
message 6 1 okra 2
read 7 dev 1 okra
answer 8 dev
read 9 esha 2 okra
message 9 2 okra 2
read 10 farid 2 okra
```

Server 1 hears of version 2 at 6 and never shows 50 again. Server 2 hears of it at 9; between 4 and 9 it honestly shows a number that is out of date.

## Understand The Problem

- A message carries a version, so it can be compared. Without one, a late message would also delete good copies.
- The seen version outlives the copies. It is needed most when both caches are empty.
- Each server decides for itself what is old. Another one may still be right to use the same copy.

> **Note:** The local life is the safety net. If a message is very late, the local copy still ends after `life` seconds.

## Coming Up With The Solution

### Example 1: a copy that comes back

Two servers. Server 2 asks the database and gets version 1, but the answer travels. The stock changes, and server 1 hears of version 2; the shared cache is empty, so there is nothing to delete. Now the answer reaches server 2, which has not heard, and it puts version 1 into the shared cache. Server 1 reads, finds version 1, knows 2, and asks the database.

**Why this example?** If server 1 trusted the shared cache, its customers would see the new number and then the old one again.

### Brute force

Write down each version met and each copy stored, and search the notes at every read. Right, but slow after a long day.

### Optimal

Keep one number for each seed and let every version pass through one helper, which raises it and says whether a copy is old. Then the three methods are short: `read` goes from near to far, `answer` stores only what is not old, `message` deletes only what is old.

## Writing The Solution

Make one `StockServer`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per call and the extra space is O(s) for s seeds on each server.

Common mistake: Seeing a message as an order, "delete now". It is a fact, "version 2 exists". An order is carried out and forgotten, and the slow answer after it brings the old number back.

**Compare versions, not times of arrival, and remember the highest.**
