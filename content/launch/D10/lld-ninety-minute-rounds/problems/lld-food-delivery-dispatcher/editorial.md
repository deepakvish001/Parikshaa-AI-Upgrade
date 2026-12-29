## Problem

**Give each order to one free rider by a rule that can be changed, and never leave an order waiting beside a free rider.**

```text
Input              Output
10                 yes
rider asha 0 0     yes
rider ravi 5 5     on:ravi
order o1 4 4 9 9   on:asha
order o2 1 1 2 2   waiting
order o3 5 5 6 6   yes
delivered o1       on:ravi
status o3          done
status o1          no
delivered o1       o1>ravi o2>asha o3>ravi
log
```

Ravi is nearer to `o1`, so Asha gets `o2`. `o3` finds nobody. When Ravi delivers, he takes it at once, and the log shows three entries.

## Understand The Problem

- The rule sees two numbers and gives one back. It knows no rider, no order, no queue.
- Orders wait only while nobody is free, so a rider who becomes free never has to be compared with others.
- Resting and having an order are two different facts; free means neither.

> **Note:** That second point is the invariant of this system. Say it aloud in the round.

## Coming Up With The Solution

### Example 1: two riders in a small town

K and L are free, 3 and 5 steps from a shop. K gets order one. L gets order two. Order three waits. L rests and then delivers: nobody takes order three. K delivers and takes it.

**Why this example?** It shows that delivering does not always mean being free.

### Brute force

Put maps for places, counts and states into one class and write an `if` for each rule. Then the lines "take the oldest waiting order" stand in four methods, and one of them soon forgets the rest.

### Optimal

`Rider` answers `isFree` and the steps, `Order` knows its state and its rider. `Dispatcher` asks the rule for a cost and keeps the lowest. The four ways to become free all end in one method, which checks the rider and the queue. The log is called in the one place where orders are given.

```text
   «interface»                          «interface»
    RiderRule <------- Dispatcher ------->  Log
  cost(steps, done)    order, delivered,  assigned(order,
    ^    ^    ^        cancel, rest,       ^      rider)
    |    |    |        back, status        |
    |    |  Mixed        |       |       Diary
    |    |  (program's)  | 0..*  | 0..*  (program's)
    |  FewestDone      Rider -- Order
  Nearest              place,   from, to,
                       done     state
```

## Writing The Solution

Make one `Dispatcher`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r) for an order and the extra space is O(r + n).

Common mistake: Keeping a separate list of free riders. It must be mended in every method, and after a rest or a cancel it tells a lie.

**When the same step follows four events, give the step one home.**
