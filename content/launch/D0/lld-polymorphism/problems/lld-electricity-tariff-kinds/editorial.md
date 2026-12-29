## Problem

**Remove the question for the class from the meter, then let it change its tariff.**

```text
Input                        Output
7                            40000
slab home-rate 100 300 500   2000
flat shop-rate 2000 400
meter flat7 home-rate
meter shop shop-rate
use flat7 90 30
due flat7
due shop
```

The slab tariff works out 100 · 300 + 20 · 500 = 40000 for flat 7. The shop's flat tariff answers 2000 for no units at all.

## Understand The Problem

- A tariff holds rates and rules. The units belong to the meter, because many meters may share one tariff.
- `due()` may be asked at any moment and as often as you like.
- After a switch the old stretch is only a number; nobody needs its tariff again.

> **Note:** This change is called "replace conditional with polymorphism". Behaviour stays the same first, and the new need comes after.

## Coming Up With The Solution

### Example 1: a pump on two tariffs

The pump uses 5 units at 2 paise and switches to 3 paise. At that moment 10 is written down and the counters go to 0. After 4 more units it owes 10 + 12 = 22.

**Why this example?** The switch turns a stretch that could still change into a fixed sum.

### Brute force

Add a fourth branch for solar and keep all readings in a list with their tariffs. It works until the next tariff comes, and each time a method that already gives right bills has to be opened.

### Optimal

Step one: each branch of `due()` uses the numbers of one class, so it moves into that class as `cost`. `due()` becomes one call. Step two: `switchTo` stores `due()` as the closed sum, sets the counters to 0 and takes the new tariff. `due()` adds the sum and the present stretch. With the switch gone, the second step is a few short lines.

```text
            «interface»
              Tariff <------------ Meter
         cost(day, night)    1     day, night, closed sum
     ^       ^       ^     ^       use, switchTo, due
     |       |       |     |
    Slab    Flat   Night  Solar (the program's)

  tariffs hold rates only; the units belong to the meter
```

## Writing The Solution

Make one `Meter`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for each call and the extra space is O(1) for a meter.

Common mistake: Saving units in the tariff object because the formula is there. Two meters on one tariff then pay for one another.

**When code asks for a class to choose a rule, the rule is living in the wrong place.**
