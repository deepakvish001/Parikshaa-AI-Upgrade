## Problem

**Let each state of an order say what is allowed, do it and word the answer.**

```text
Input            Output
10               cancel pay
order o1 450     cannot ship while placed
actions o1       paid 450
act o1 ship      on the way
act o1 pay       nobody home, try 1
act o1 ship      delivered
act o1 miss      returned, 450 paid back
act o1 deliver   -
act o1 return    placed paid shipped delivered returned
actions o1
history o1
```

Shipping is refused while the order is placed, because `placed` lists only cancel and pay. At the end `returned` lists nothing.

## Understand The Problem

- The check in `act` is the same for all states: is the word in the list?
- Everything special to a state, also its messages, stands in that state's class.
- `history()` gives a copy, for it is the order's own memory.

> **Note:** A counter such as the missed visits is data of a state, so it belongs to the object, not to the class.

## Coming Up With The Solution

### Example 1: a parcel for a hostel room

The parcel is shipped and nobody opens. The state object counts 1 and stays. The office moves the order to a check, and the check keeps that object. After the approval the same object is back, still at 1, so the next miss says try 2.

**Why this example?** Moving away and back lost nothing, because the object itself came back.

### Brute force

Keep the state as a word, a table from words to actions and a long `if` for the messages. Every new state changes the table and the `if`. The program's `draft` and `check` stand in neither.

### Optimal

`Order` asks the state for its actions, refuses in one place, and otherwise calls `perform`. The state calls `moveTo` with the next object. A new state is a new class that names its own actions.

```text
  Order -----------------------> OrderState
  amount, state, moveTo      1   name, actions
  act, actions, history          perform(action, order)
                                    ^
                                    |
    +---------+----------+----------+---------+
    |         |          |          |         |
  Placed    Paid      Shipped   Delivered   Final(name)
                      (misses)              cancelled, returned

  the program's own: DraftState, CheckState(before)
```

## Writing The Solution

Make one `Order`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for an action and the extra space is O(h) for a history of h states.

Common mistake: Returning the history list itself. The first caller that empties it has changed the order without calling one of its methods.

**The order guards the door; the states know the rules.**
