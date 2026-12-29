## Problem

**Decide in each second which cards are sent, so that repeats can never bury the server.**

```text
Input
1
{"price": 2, "full": 4, "tries": 5, "room": 5, "new": [2, 1, 0], "down": [[0, 0]]}

Output
{"answered": 3, "calls": [2, 3, 0], "given_up": []}
```

Two calls fail in second 0. The full purse of 4 pays for both repeats at 2 each, and with the new card that makes 3 calls, all answered.

## Understand The Problem

- First calls are free: new customers are always served.
- Repeats need coins, and coins come from answers. While the server is down, the purse runs dry and the repeats stop by themselves.
- The top `full` limits the burst after a long good time.

> **Note:** Each counter alone did something harmless. All together they sent ten times the usual load, and that load was the fault now, not the hiccup.

## Coming Up With The Solution

### Example 1: a server with room for 4, two new cards a second, price 2, purse 2

It is down in seconds 5 and 6. In 5 two calls fail. In 6 two new cards and one repeat fail, and the purse is empty. In 7 only the two new ones go; both are answered and bring 2 coins. In 8 one repeat goes with the two new ones. The line gets shorter from here on.

**Why this example?** It shows the purse running dry and filling again.

### Brute force

Call again every second. After a hiccup of one minute all the waiting cards come at once, more than the server can finish, so all fail and all come again. It never ends by itself.

### Optimal

The object remembers coins, a waiting line, the calls made for each card and the cards given up. Each turn does the five steps in order, and each card is moved a few times at most.

## Writing The Solution

Make one `ProofDesk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(calls) per case and the extra space is O(waiting cards).

Common mistake: Forgetting the free call. In the evening no new cards come, no answers bring coins, and the last customers wait for a proof for ever.

**Let successes pay for repeats, and a sick server gets the rest it needs.**
