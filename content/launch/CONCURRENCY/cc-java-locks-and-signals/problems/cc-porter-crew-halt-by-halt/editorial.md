## Problem

**How do you make the same porters wait for each other at every halt and report each halt once?**

```text
Input   Output
3 1     halt 1: total 22, busiest porter 2
4 9 9
```

The halt has `4`, `9` and `9` bags, so the total is `22`. Porters 2 and 3 tie at `9`, and the smaller number wins.

## Understand The Problem

- The meeting happens `h` times with the same `p` threads.
- The note for a halt must be written before anyone moves on, or the next bags overwrite the old ones.
- The total starts from zero at every halt.

> **Note:** the threads arrive in any order, so no porter can be chosen in advance to write the note.

## Coming Up With The Solution

### Example 1: a fast porter

Take `p = 2`. Porter 1 loads `5` and waits. Porter 2 arrives with `8`: it is the last, so the barrier runs the action first, which writes total `13` and busiest porter 2. Then both are released. Porter 1 may now store its next bags; the old ones are already counted.

**Why this example?** it shows that the action runs at the one safe moment, when all have arrived and none has left.

### Brute force

Count arrivals under `synchronized` and keep a round number. The last porter writes the note, raises the round and calls `notifyAll`; the others wait while the round is unchanged. Waiting on the count itself fails, because the count is reset for the next halt.

### Optimal

`CyclicBarrier(p, action)` does this. Each porter stores its bags in its own place of an array and calls `await()`. When the last one arrives, that thread runs the action: it raises the halt number, adds the array, finds the first largest value and writes the note. Only then are all released, and the barrier is ready for the next halt. `await` also makes the stored bags visible to the action.

## Writing The Solution

Make one `PorterCrew`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(h * p) and the extra space is O(p).

Common mistake: using a `CountDownLatch`, which stays open after the first halt, or keeping the total in a field and never clearing it.

**For rounds of the same threads, use a barrier and put the once-per-round work in its action.**
