## Problem

**Lead an order from the cart to its delivery or its refund, while prices, fees and rules change around it.**

```text
Input                     Output
11 5 300 40               ok
restaurant dosahut 4      ok
rider ravi                ok
dish dosahut dosa 70      140
add asha dosahut dosa 2   1
total asha                160
place asha                ok
bill 1                    76
cook 1                    cancelled
cancel 1                  84
status 1
earned
```

The bill is 140 + 20. The cook has begun, so 20 and 56 come back, and the app keeps 84.

## Understand The Problem

- Until it is placed the cart follows the menu; afterwards nothing may move the order.
- A refund rule is an object. The order can carry it along like a number.
- A rider belongs to an order only while it is on the way.

> **Note:** The stages form a line: `placed`, `cooking`, `onway`, `delivered`, and `cancelled` can be reached from the first three.

## Coming Up With The Solution

### Example 1: a tea stall that brings tea to an office

Tea costs 10 and three are in the cart. The price goes up to 12, so the cart says 36. With a fee of 5 the order is placed at 41. The price goes up to 15; the bill is still 41. Cancelled at once, 41 comes back.

**Why this example?** It shows the same price change before and after the order is placed.

### Brute force

Keep a map for the price, one for the stage, one for the rider and one for the rule in the app. Every method then repeats the same checks, and one forgotten map gives a wrong refund.

### Optimal

Three small classes carry the work. `Cart` knows dishes and asks the restaurant for prices. `Order` gets food, fee and rule once, keeps its stage and says itself whether a step is allowed. `FoodApp` finds the order and hands out riders. Who earns what is written in one line each.

```text
  «interface» DeliveryFee <--- FoodApp ---> «interface» RefundRule
     fee(food, km)              |  |  |        refund(stage, food, fee)
       ^          ^             |  |  |           ^            ^     ^
  DistanceFee  FlatFee          |  |  |      StageRefund  KindRefund |
        (the program's)         |  |  |            (the program's)   |
        +-----------------------+  |  +------------+                 |
        v 0..*                     v 0..*          v 0..*            |
    Restaurant <--------------- Cart             Order  -------------+
    name, km, menu    1    dish: quantity        food, fee, stage,
    setDish, removeDish    live prices           rider, its own rule
```

## Writing The Solution

Make one `FoodApp`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d) for a command, d dishes in a cart and the extra space is O(n).

Common mistake: Asking the app for its rule when an order is cancelled. It looks right until the rule changes between placing and cancelling, and old customers get the new deal.

**What was agreed belongs to the order; what may still change belongs to the menu.**
