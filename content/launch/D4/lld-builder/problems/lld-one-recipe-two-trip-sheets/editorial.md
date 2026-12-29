## Problem

**Write the recipe of a trip once, and let different builders make different sheets from it.**

```text
Input              Output
4                  day 1 ride nashik goa 450
stop goa 450 2     day 1 meal highway
stop hampi 300 0   day 1 stay goa 2
home nashik        day 3 ride goa hampi 300
text 520           day 3 meal hampi
                   day 3 ride hampi nashik 520
                   day 3 meal highway
```

The director says ride, meal, stay, ride, meal, ride, meal. The text builder turns each call into a line and moves the day from 1 to 3 after the two nights.

## Understand The Problem

- What happens on a trip is the director's knowledge. The rule about 300 km stands there and nowhere else.
- What a step means is the builder's knowledge: a line of text, or an amount.
- `lines()` and `total()` are not in the interface, because the results have different types. The caller made the builder and asks it directly.

> **Note:** This is the builder pattern with a director.

## Coming Up With The Solution

### Example 1: one day in nashik

Home is pune, one stop nashik at 210 km for 0 nights, 210 km back. The director calls `travel`, `meal`, `travel`. At 3 a km and 80 a meal the cost builder has 630, 710 and then 1340.

**Why this example?** The text builder would make three lines from the same three calls.

### Brute force

Write one function for the text and one for the price. Both loop over the stops and both know the highway rule. When the limit changes, one of them is forgotten, and plan and price no longer agree.

### Optimal

`plan` walks over the stops and remembers only the place we are at. A private `ride` makes the `travel` and the highway meal, for the way out and the way back. Each builder keeps its own small state. A third sheet is a new class, and the director stays closed.

```text
  TripDirector(home) -- plan --> «interface» TripBuilder
  the order of steps             travel, stay, meal
                                    ^    ^    ^
              +---------------------+    |    +-- the program's own
              |                          |
      TextPlanBuilder            CostSheetBuilder
      day, lines[]               prices, sum
      lines()                    total()
```

## Writing The Solution

Make one `TripDirector`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s) for a plan and the extra space is O(s).

Common mistake: Letting a rule of the trip slip into one builder, such as the highway meal into the text. That sheet looks right, and all the others miss it.

**One place knows the order, each builder knows only its own result.**
