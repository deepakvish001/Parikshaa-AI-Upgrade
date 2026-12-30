## Problem

**Give the status and refund of an order as they follow from the times when things happened, not when the news came.**

```text
Input                        Output
13                           1 taken
100 30                       2 taken
event 5 1 7 placed 5         4 taken
event 9 2 7 accepted 8       order 7 accepted no 4
event 50 4 7 picked 48       3 taken
status 7                     4 repeat
event 60 3 7 cooked 20       order 7 picked no -
event 61 4 7 picked 48       5 taken
status 7                     order 7 delivered cold -
event 70 5 7 delivered 66    6 taken
status 7                     8 closed
event 165 6 7 cancelled 30   order 7 cancelled full 4 5
event 166 8 7 cancelled 15
status 7
```

Event 4 comes too early and counts only when `cooked` arrives. The late cancel, pressed at 30, arrives one second before it would be too late. It turns the refund from `cold` to `full` and makes 4 and 5 refused.

## Understand The Problem

- Refused is not the same as closed: a refused event is kept and may count later, a closed one is not taken at all.
- `at` orders the story, `now` only decides whether the order is closed.
- An order that has not ended never closes, however old it is.

> **Note:** The wait is a deal. A longer one lets more late news in, a shorter one settles the money sooner.

## Coming Up With The Solution

### Example 1: a late cancel

Take `wait` 60. Events `placed` 1, `accepted` 2, `cooked` 5 and `picked` 9 are taken, so the status is `picked`. At 20 a `cancelled` with `at` 7 arrives. Sorted, it stands between 5 and 9 and is possible from `cooked`. The status becomes `cancelled`, the refund `full`, and `picked` is now refused. From 67 on the order is closed.

**Why this example?** The order of arrival says that the food was on the road first. The order of the buttons says that the customer was in time, and the refund must follow that.

### Brute force

Keep one list of all events and search it for each next step. With 2000 lines this works, but each question reads the events of every other order too.

### Optimal

Keep for each order a sorted list of all its taken events. One helper goes through it and returns the last step, the time of each step and the refused ids. `status` reads the refund from these times. `event` drops a known id first, then asks the helper whether the order is closed, and only then puts the event in. As nothing else is stored, no arrival order can leave a wrong status behind.

## Writing The Solution

Make one `Orders`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(events of the order) per call and the extra space is O(q).

Common mistake: Keeping only a status and moving it on with each arrival. It passes every test in an office with good network. Then a kitchen goes offline, `picked` comes before `cooked`, is refused for good, and the order hangs for ever.

**Store what happened and when; work out the status from it.**
