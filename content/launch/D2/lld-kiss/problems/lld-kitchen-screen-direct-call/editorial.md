## Problem

**Let the kitchen know whether a waiter has seen that a dish is ready.**

```text
Input              Output
8                  [north] new 1 dosa
kitchen north      1
order north dosa   [north] new 2 idli
order north idli   2
look north no      [north] ready 1 dosa
ready north 1      waiting
look north yes     [north] ready 2 idli
ready north 2      served
open north         1
```

The first `ready` is shown but nobody looks, so order 1 waits. The second is seen, so order 2 is closed.

## Understand The Problem

- Only the answer to `ready` decides something. The others are shown and forgotten.
- `ready` and `cancel` close an order in the same way.
- The program writes messages down at the moment of `show`, so their order is tested.

> **Note:** The interface `Screen` stays. The kitchen still does not know what kind of screen it has.

## Coming Up With The Solution

### Example 1: one order and a screen nobody looks at

`order` shows `new 1 tea`. `ready` shows its message, gets false and leaves the order open. Then a waiter looks: `ready` shows the message again, gets true, closes the order, and since nothing is open, `all clear` follows.

**Why this example?** The same call has two results, and only the answer of the screen makes the difference.

### Brute force

Add a reply topic to the bus, or a callback in each event. Then there are two queues and a state for replies that have not come, all to carry one true or false.

### Optimal

Take the bus away and keep the screen in a field. `ready` calls `show` and looks at the result, then closes the order. A small private method closes it and shows `all clear`, for `ready` and `cancel` alike. This shape is right because there is one listener: a call says who is told, when, and what came back. If a second listener comes one day, a list of them is quickly added.

```text
   Kitchen                       «interface»
   order(dish)      ---------->    Screen
   ready(number)      calls      show(text): seen?
   cancel(number)                     ^
   openOrders()                       |
                                 the program's screen
```

## Writing The Solution

Make one `Kitchen`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(log n) for a message and the extra space is O(n) for the open orders.

Common mistake: Closing the order first and showing the message after it. Then `all clear` comes too early, and an order that nobody saw is lost.

**Build for the listener you have, not for ten that you imagine.**
