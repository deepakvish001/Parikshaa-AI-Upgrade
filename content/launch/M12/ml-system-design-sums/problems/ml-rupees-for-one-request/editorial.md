## Problem

**Find how many machines each hour rents and what 1000 requests cost with everything included.**

```text
Input                     Output
1                         13 3490.000000 19.388889 0.264706
2 0.5 0.8 1 200.00 0.50
1000 200 10000 500
10.00 40.00
```

Half the requests miss the cache and each takes 0.5 seconds. With 0.8 busy the hours rent 4 and 13 machines, and 3490 rupees over 180 thousand requests is 19.39 for 1000.

## Understand The Problem

- The two token counts have different speeds: writing is much slower than reading.
- `busy` changes how many machines are rented, not how much work there is.
- The floor `least` counts in quiet hours too.

> **Note:** The price on a rate card says rupees an hour. The price of an answer depends just as much on how full the machines are, and small apps mostly pay for waiting.

## Coming Up With The Solution

### Example 1: one evening

Two hours with 5 and 9 requests a second, no cache, 0.4 seconds each, busy 0.5, rent 100. The needs are 4 and 7.2, so 4 and 8 machines, 1200 rupees. Requests: 14 times 3600 is 50,400. So 1000 cost 23.81.

**Why this example?** The first need is exactly whole and the second is not, and both rules show.

### Brute force

In each hour add machines one at a time until the need is met. It is right, but slow when an hour needs thousands.

### Optimal

Compute the work of every hour as one array, divide by `busy`, take off the small allowance and round up. Lift to `least`. Then three sums give everything: machine hours for the rent, load times 3600 for the requests, and work for the idle share.

## Writing The Solution

Read the input, call `request_bill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Dividing by the requests that reached a machine. The cache made them fewer, but the riders got all the answers.

**Round up each hour, then divide by everyone served.**
