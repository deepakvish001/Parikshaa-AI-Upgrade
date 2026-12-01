Sometimes k, the number of steps, is up to 10^18: over 300 years at 10^8 steps per second. There are 2 common shortcuts.

**A formula.** If each step changes the state in a fixed way, add up the effect. A lift that goes up 3 floors, then down 1, again and again from floor 0, gains 2 floors per pair of moves: after k moves it is at 2 · (k / 2) + 3 · (k % 2).

**A cycle.** If the state has a limited number of values, it must repeat. 7 lamps have only 2^7 = 128 patterns, so within 128 steps some pattern comes back. After that it repeats forever, since the next state depends only on the current one.

The method:

1. Keep `firstSeen[state]`, the first step of each state, and `order[t]`, the state at step t.
2. Simulate until the current state is already in `firstSeen` (or until step k, if k is small).
3. If the repeat is at step t and the state was first seen at step `start`, the cycle length is `len = t - start`.
4. For k ≥ `start`, step k has the same state as step `start + (k - start) % len`.

The steps before `start` are the **tail**; using `k % len` forgets it, the usual bug.

**Worked example 4: 7 lamps for 10^18 seconds.** 7 lamps stand in a circle. Every second, a lamp is on if exactly 1 of its 2 neighbours was on. At first only lamp 0 is on. The state is the whole string, the key of a `map` (C++) or `HashMap` (Java). Second 8 repeats second 1, so second 0 is the tail and the cycle length is 7. Second 10^18 matches second 1 + (10^18 − 1) % 7 = 1, found after only 8 steps.
