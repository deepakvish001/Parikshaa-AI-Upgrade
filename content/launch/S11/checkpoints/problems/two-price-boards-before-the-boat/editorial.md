## Problem

**Exchange at most two price boards so that the price you can be sure of is as large as possible.**

```text
Input           Output
7               8
1 1 2 2 3 3
HSSMMMM
0 0 0 8 8 3 4
```

The left fork offers 8 and the right one only 4. One of the two 8 boards is spare, so it can go to the right side.

## Understand The Problem

- `S` forks are your choice, `H` forks are the harbour master's choice.
- The boards are exchanged before anyone moves.
- Only the price is asked, not the pair of docks.

> **Note:** If a price can be made sure, every smaller price can too. So we may search on it.

## Coming Up With The Solution

### Example 1: two needed boards

The master picks between a dock with 1 and a fork of his own with two docks of 9. To get 9 you must move a 9 to the first dock, but both 9 docks are needed. The answer stays 1.

**Why this example?** It shows that a good board cannot always be taken away, even when the other dock is perfect for it.

### Brute force

Try every pair of docks and play the game again. With about 50000 docks that is more than a thousand million games, far too slow.

### Optimal

Binary search the price `x`, and call a dock good when it shows at least `x`. Bottom-up, find who wins at every point and the fewest good docks a winning plan needs there: a dock needs 1, your fork takes the smallest of its winning channels, the master's fork adds all of them. If the root already wins, stop. Otherwise a bad dock must turn good. Walk down from the root through losing points. At your fork every channel is open. At the master's fork a channel is open only if it is the single losing one, and the needs of the other channels are added. A bad dock reached with an added need smaller than the number of good docks leaves one good dock spare, and that one gives its board.

## Writing The Solution

Read the input, call `bestPrice`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-price-boards-before-the-bo-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Checking only that the bad dock flips the root, and forgetting that the other dock loses its good board.

**An exchange is one gain and one loss: prove the gain flips the game and that some loss is harmless.**
