## Problem

**Let many threads change named counters so that no change is lost and different counters do not wait.**

```text
Input            Output
8                5
board tea milk   -1
add tea 5 10     5
add tea 6 10     -1
value tea        5
value ghee       0
take tea         0
value tea
value milk
```

The rule refuses 11 because the limit is 10, so tea stays at 5. The unknown name answers -1, and `take` hands out 5 and leaves 0.

## Understand The Problem

- `change` is a compound action: read, ask the rule, write. It must look like one step.
- `take` is one too: a read and a write.
- The set of counters is fixed in the constructor, so looking a name up needs no lock.

> **Note:** A lock protects data only when everybody who touches the data uses the same lock.

## Coming Up With The Solution

### Example 1: a gate counter with room for one more

The counter stands at 4 and the limit is 5. Thread A reads 4, and its rule thinks. Thread B wants the same counter and waits. A stores 5 and lets go. B reads 5 and is refused. If B had read 4 too, both would have been let in.

**Why this example?** It shows why the lock must stay closed while the rule thinks.

### Brute force

Put `synchronized` on every method. The numbers are right, because there is one lock for everything. But the lock of the board is held while a slow rule runs, so a change of milk waits for a change of tea.

### Optimal

Give each counter a small object of its own and use it as the lock. `change` finds the object, locks it, asks the rule, stores the answer and lets go. `value` and `take` lock the same object. This shape says in code what belongs together: a value and the lock that guards it live in one place, and nobody outside can reach either.

```text
  CounterBoard                         Counter (private)
  names -> counters  ----------- 1..6  value
  value(name)                          guarded by its own lock
  change(name, rule) --+
  take(name)           |               «interface»
                       +-------------> Rule
                          asks once    next(now)
```

## Writing The Solution

Make one `CounterBoard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a call and the extra space is O(n).

Common mistake: Making each step safe on its own. A locked read, then the rule, then a locked write looks careful, yet two threads can read the same value. An `AtomicLong` with `updateAndGet` has another problem: it may ask the rule again. And `ConcurrentHashMap.compute` may hold up other names too.

**Lock the whole decision, and only the thing it is about.**
