## Problem

**Find app servers, cache and file servers that carry the peak with one machine of each kind down, within the budget.**

```text
Input
2
{"searches": 1000, "opens": 100, "server_rps": 500, "books": 100000, "book_mb": 5, "disk_gb": 500, "link_mbps": 1000, "hits": [[0, 0], [4, 40], [16, 70]], "server_price": 10, "gb_price": 1, "file_price": 50, "budget": 310}
{"searches": 1000, "opens": 100, "server_rps": 500, "books": 100000, "book_mb": 5, "disk_gb": 500, "link_mbps": 1000, "hits": [[0, 0], [4, 40], [16, 70]], "server_price": 10, "gb_price": 1, "file_price": 50, "budget": 250}

Output
{"servers": 4, "cache_gb": 16, "file_servers": 3}
servers:ok disk:ok network:ok cost:ok
null
no design
```

With 16 GB in each app server, three file servers send what is left; without a cache it takes seven, and they are dear.

## Understand The Problem

- The app servers see every request, with a cache or without.
- File servers are rented for two reasons, disk and network. The larger number of the two decides.
- A cache sits in every app server, so its price is multiplied by their number.

> **Note:** A design with a spare is not a waste. The peak and a broken machine can come on the same evening.

## Coming Up With The Solution

### Example 1: the reason that decides

Say the disks need 6 file servers and the network needs 9. A cache that halves the opens brings the network to 5 or so. Now the disks decide, and 6 remain. A still bigger cache changes nothing, whatever it costs.

**Why this example?** The gain from a cache ends where the other reason begins. That point, not the best hit rate, tells you the size to buy.

### Brute force

Three loops over the ranges make more than 5 million designs for one library.

### Optimal

The app servers follow from the requests alone: divide by 75% of one server, round up, add one. For each cache size in the table, work out the file servers for the network, with one more as a spare, and the file servers for the disks. Take the larger. Price each of these few designs, with the cache counted on every app server, and compare the cheapest with the budget. A size between two rows costs more and answers nothing more, so it is never needed.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rows of hits) and the extra space is O(1).

Common mistake: Sizing the file servers by traffic only. The library then answers quickly, but there is no room for the second copy of its books.

**Ask for what reason each machine is there, because only the reason that asks for most decides.**
