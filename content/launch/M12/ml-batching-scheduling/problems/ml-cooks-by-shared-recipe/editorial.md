## Problem

**Cut the sorted requests into one part for each server so that the slowest finish is as early as possible, when shared beginnings are read once per server.**

```text
Input     Output
1         2.500000
4 2
2 1
3 5 1 2
3 5 1 3
1 7
2 5 2
```

Server 0 has speed 2 and takes the three requests that begin with 5: 5 tokens, 2.5 seconds. Every other cut takes at least 3.

## Understand The Problem

- The input is not sorted; you sort it.
- Servers keep their order, and a part may be empty.
- A beginning is read again on each server that needs it.

> **Note:** Real routers do this only roughly, because requests keep coming. They send a prompt to the server that already holds its longest beginning, unless that server is too busy.

## Coming Up With The Solution

### Example 1: three requests, speeds 1 and 1

Requests 1 1, 1 2 and 1 3 bring 2, 1 and 1 new tokens. Within 2 seconds server 0 takes only the first, server 1 only the second, and one is left. Within 3 seconds server 0 takes two, and server 1 reads 2 for the last. The answer is 3.

**Why this example?** The total is 4 for two servers, but 2 seconds are not enough: the opening is read twice.

### Brute force

Try each cut for each server and count the beginnings in sets. With 20,000 requests and 2,000 servers that is hopeless.

### Optimal

In dictionary order everything a request shares with earlier ones, it also shares with its neighbour. So running sums of the new tokens give any part's work: the full length of its first request plus the sum over the rest. For a guessed time, each server takes as many as fit. Taking more never harms, because a shorter rest never has more work. Then halve the guess.

## Writing The Solution

Read the input, call `least_time`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L log n + 60 · s · log n), where L is the number of all tokens and the extra space is O(L).

Common mistake: Using only the running sums. The first request of a part has no neighbour on its server and costs its full length.

**Sort to bring equal openings together, then guess the time and fill greedily.**
