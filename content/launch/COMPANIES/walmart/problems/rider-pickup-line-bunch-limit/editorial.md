## Problem

**Say which rider leaves at every serve when riders of one app stand in bunches of limited size.**

```text
Input                 Output
10 2                  1 3 2 4 5
7 3 7 7 0 7 0 0 0 0
```

With a limit of 2, riders 1 and 3 share a bunch and rider 2 waits behind them. Rider 4 cannot join the full bunch, so he stands behind rider 2, and rider 5 joins him.

## Understand The Problem

- An event `0` removes the front rider, and `g > 0` adds a rider of app `g`.
- Only the newest bunch of an app can take a rider.
- A rider gets a number when he arrives, so numbers are not the order of leaving.

> **Note:** The limit counts the riders waiting now, not all who ever stood in the bunch.

## Coming Up With The Solution

### Example 1: a bunch that gets room again

Take limit 2 and the events 5, 5, 8, 0, 5, 0, 0. Riders 1 and 2 form a bunch of app 5, and rider 3 of app 8 stands behind. Rider 1 leaves. Rider 4 of app 5 finds only one rider in his bunch, so he joins it. The serves give 1, 2, 4.

**Why this example?** The front bunch had lost a rider, so it could take a new one, and that rider got ahead of app 8.

### Brute force

Keep one long list of riders and search it at every arrival. With 100000 events and a long line this takes billions of steps.

### Optimal

The order of bunches never changes: new ones come at the back and only the front one shrinks. So keep a queue of bunches, where each bunch is itself a queue of riders (a linked list in C). Also keep the newest bunch of each app. On arrival, join that bunch if it has at least 1 and fewer than `c` riders, else start a new one. On serve, take the first rider of the front bunch and drop the bunch when it is empty. Every event is constant work.

## Writing The Solution

Read the input, call `serveOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rider-pickup-line-bunch-limit-run]]

The time complexity is O(q) and the extra space is O(q).

Common mistake: joining a bunch that already left the line. It has 0 riders, which is below the limit, and the rider is lost.

**When people only join known places and leave from the front, a queue of queues is enough.**
