## Problem

**How do you hold the train until everyone on board has finished, when riders keep joining and leaving?**

```text
Input   Output
3 2     station 1: work 5, aboard 1
1 3 5   station 2: work 12, aboard 2
2 3 7   station 3: work 12, aboard 0
```

Station 1 has one rider with `5` points. At station 2 a second rider with `7` boards, so the line shows `12`. Both get off at station 3.

## Understand The Problem

- The group to wait for is different at different stations.
- A rider who gets off must not be waited for again.
- A rider who boards must be counted before the train could leave without them.

> **Note:** a `CyclicBarrier` has a fixed size, so it does not fit.

## Coming Up With The Solution

### Example 1: a swap at one station

The guard is always one party. A boards: two parties. At station 1 A finishes and waits; the guard arrives, the phase moves on. B boards: three parties. A gets off at station 2 and deregisters; when B and the guard have arrived, the phase moves on and two parties remain.

**Why this example?** it shows both changes of the count, one up and one down.

### Brute force

Keep `aboard`, `done` and a `station` number under `synchronized`. Riders wait while the station number is unchanged, and the guard waits until `done` equals `aboard`. It works, with several counters to keep in step.

### Optimal

A `Phaser` counts its parties while it runs. Create it with `1` party, the guard. `board` calls `register`, done by the guard before the rider starts, so the newcomer is counted at once. `finishStation` calls `arriveAndAwaitAdvance`. `getOff` calls `arriveAndDeregister`, which arrives and lowers the number of parties without waiting. The guard's `leaveStation` calls `arriveAndAwaitAdvance` and then returns the number of riders aboard. Read that number inside `onAdvance(phase, parties)` as `parties - 1`: it runs before anyone is released, so no rider can get off in between. Asking `getRegisteredParties()` afterwards can be too late.

## Writing The Solution

Make one `Journey`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s * r) and the extra space is O(1).

Common mistake: registering inside the rider's own first call, when the train may already have gone, or arriving without deregistering at the last station.

**With a `Phaser`, join before you are needed and leave when you are done.**
