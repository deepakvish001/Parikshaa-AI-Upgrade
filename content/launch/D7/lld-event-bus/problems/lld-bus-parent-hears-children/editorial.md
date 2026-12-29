## Problem

**Deliver an event to everyone who asked for its type or for any type above it.**

```text
Input             Output
6                 ok
type order -      ok
type paid order   1
on order asha     2
on paid ravi      ravi paid tea
emit paid tea     asha paid tea
emit order milk   2
                  asha order milk
                  1
```

`paid` lies under `order`, so Asha hears both events, while Ravi hears only his own type.

## Understand The Problem

- The sender names a type and never knows who listens.
- Going up is allowed, going down is not: whoever wants payments does not want every order.
- The number belongs to the subscription, not to the handler, because one object may hold many.

> **Note:** This is the observer idea with a middleman: sender and handler know only the bus.

## Coming Up With The Solution

### Example 1: a hostel notice system

`mess` lies under `hostel`. The warden listens to `hostel`, the cook to `mess` and to `hostel`. A `mess` event collects the cook, then the warden; the cook's second place is skipped. Two calls.

**Why this example?** It shows the order from below to above, and one object on two levels.

### Brute force

One list of all subscriptions, and for each event a question to every entry: does your type lie above this one? It is right, but each event pays for all types, and the order by level needs a sort.

### Optimal

The bus holds two small tables by type name, the parent and the subscriptions. A private method answers one question: who hears this type? `publish` then calls that finished list. Finding and calling are apart, so nothing a handler does to the bus can disturb the round.

```text
   Event            EventBus                       «interface»
  type, text  <---  addType, publish  -------->      Handler
                    subscribe, unsubscribe  0..*   handle(event)
                        |                            ^       ^
                        | type -> parent             |       |
                        | type -> subscriptions   Logger    Once
                                                  (the program's)
```

## Writing The Solution

Make one `EventBus`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d + h) for a publish, d types on the way up, h subscriptions there and the extra space is O(types + subscriptions).

Common mistake: Calling handlers while walking over the live list. All goes well until one of them unsubscribes itself, and then its neighbour silently misses an event.

**First settle who gets the event, then call them.**
