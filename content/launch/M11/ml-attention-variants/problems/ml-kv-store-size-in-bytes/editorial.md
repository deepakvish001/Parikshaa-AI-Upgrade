## Problem

**Count the bytes of the store, and turn the count around to find the longest chat that fits.**

```text
Input              Output
2                  1280 7
2 2 1 4 8 2 0 16   144 7
1 10 1000
3 1 4 2 2 2 0 8
1 10 120
```

Two groups with keys and values of 8 numbers make 32 numbers, 64 bytes. Two layers make 128 bytes a token, so ten tokens take 1280 and 1000 bytes hold 7.

## Understand The Problem

- Call one token in one layer a place. All places cost the same bits.
- `heads` is only there to mislead the sum: queries are used once and thrown away.
- Rounding happens once, at the very end.

> **Note:** Sharing keys changes the cost of a place. A window changes the number of places. That is why models often use both.

## Coming Up With The Solution

### Example 1: a small card

4 layers, 1 of them full, window 10, 6 bytes a place, limit 300. The limit holds 50 places. Ten tokens fill 4 · 10 = 40 places. The 10 places left go to the one full layer, one a token: 10 + 10 = 20 tokens.

**Why this example?** The chat passes the window, so both slopes of the count are used.

### Brute force

Add one token at a time until the limit is passed. With 10^15 bytes and one byte a token, that is 10^15 steps.

### Optimal

The number of places grows by `layers` for each token up to the window, and by `full` after it. Work out how many places the limit holds. If they do not fill all the windows, divide by `layers`. If they do, take away the places of the window layers and divide the rest by `full`. When `full` is 0 the store has stopped growing, so the answer is -1.

## Writing The Solution

Read the input, call `store_size`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) and the extra space is O(1).

Common mistake: Dividing the limit by the cost of a token in all layers even after the windows are full. The later tokens are cheaper than that.

**Find the cost of one place, then count places.**
