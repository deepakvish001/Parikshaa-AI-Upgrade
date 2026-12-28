## Problem

**Turn riders, calls and bytes into the average load, the load of the busiest hour and the size of the disk.**

```text
Input                                                          Output
1                                                              150.000000 1000.000000 220.320000
2 864000 3 10
10.00 500 30 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
5.00 1000 7 0 0 0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 3 0 0 0 0 0
```

The even service gives 100 a second all day and the other 900 in hour 18, so the average is 150 but the busiest hour is 1000. The disk holds 220.32 GB with its three copies.

## Understand The Problem

- `shape` tells only proportions: a row of 1 and 3 means the same as 100 and 300.
- A row of zeros is an even day, 1/24 for each hour.
- `keep[i]` is the most a service holds; a young app holds less.

> **Note:** Teams buy for the busiest hour and pay for the average. The distance between the two is the reason for adding and removing machines during the day.

## Coming Up With The Solution

### Example 1: a tea stall with two counters

7,200 people come. Counter A serves each one once, all in hour 8: 2 a second. Counter B serves each one once, half in hour 8 and half in hour 17: 1 a second in both. Hour 8 has 3 a second, hour 17 has 1. The average is 14,400 over 86,400, about 0.17.

**Why this example?** The busiest hour is 18 times the average here, so planning with the average would fail every morning.

### Brute force

Go hour by hour and service by service, and add. It is 24 times the number of services, already fast.

### Optimal

Divide each row by its sum to get shares of a day, with 1/24 for an empty row. The requests a day times this table give the load of every hour in one matrix product. Take the largest and divide by 3600. The disk is requests times bytes times the smaller of `days` and `keep`, summed, times `copies`.

## Writing The Solution

Read the input, call `daily_load`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(24 k) and the extra space is O(24 k).

Common mistake: Adding the peaks of the services. That is the peak only if all are busy in the same hour.

**Add first, take the largest after.**
