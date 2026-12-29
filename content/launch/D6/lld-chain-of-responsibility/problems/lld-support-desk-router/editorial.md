## Problem

**Give each ticket to the first desk that takes it, and keep the rest until a retry.**

```text
Input                          Output
8                              asha
agent asha 9 17 5 card login   rest
route t1 card 3                rest
route t2 login 3               3
route t3 bus 1                 asha
load asha                      none
close t1                       t2 t3
close t9
waiting
```

Asha takes `t1` with weight 3. `t2` would bring her to 6, and `t3` has another topic, so both go to `rest`. `t9` was never open, so closing it gives `none`.

## Understand The Problem

- An offer asks and takes in one call, so nothing can change between the question and the answer.
- A refusal leaves no trace at the desk.
- The waiting desk stands outside the row: `retry` must not offer a ticket to the place it comes from.

> **Note:** The last desk makes sure that every ticket has a home, so `route` never fails.

## Coming Up With The Solution

### Example 1: a repair shop on a Saturday

One worker takes phones up to a load of 4. Jobs of 3, 2 and 1 arrive. The first and the third are taken, the second waits. When the first job is closed, a retry gives the worker the waiting one, and the load is 3.

**Why this example?** The small job overtakes the larger one, which shows that each ticket is judged on its own.

### Brute force

Let the router read topics, hours and loads and decide itself. It then holds every rule of every kind of desk, and the robot, which has neither topics nor hours, needs a branch of its own.

### Optimal

Put the three rules into `Agent.offer`. The router keeps a list of `Desk`, the waiting desk, and a map from open id to its holder. One private step walks the row, and both `route` and `retry` use it. The map answers `again` and `close` at once. The clock is handed in and read at each offer, so tests can set any hour.

```text
                 «interface»
    Router ------> Desk              «interface»
  add, route  0..* name, offer,        Clock
  close, retry     finish              hour()
      |           ^   ^   ^              ^
      |           |   |   |              |
      | 1         | Robot +--- Agent ----+
      +-----> Waiting           load()
               ids()
        Robot is the program's desk
```

## Writing The Solution

Make one `Agent, Waiting, Router`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d) for a ticket, O(w · d) for a retry over w waiting tickets and the extra space is O(t) for t open tickets.

Common mistake: Forgetting to write down the new holder in a retry. Everything looks right until the ticket is closed: the agent's load never falls.

**Let each desk judge itself, and let the router remember only the order and the holder.**
