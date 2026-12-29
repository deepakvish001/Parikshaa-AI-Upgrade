## Problem

**Let the desk open new cities, and make the fee rule readable from top to bottom.**

```text
Input                    Output
5                        40
fee 1 pune 200 4         opened
open 1 goa 30 6 10 600   60
fee 1 goa 300 5          0
fee 1 goa 700 5          -1
fee 1 goa 300 11
```

`pune` gives 40 as before. `goa` is opened with its own four numbers, and the same rules answer 60, 0 and -1.

## Understand The Problem

- The two blocks of the old code differ only in four numbers.
- Three reasons give `-1`, and all three come before the free delivery.
- Each desk has its own cities.

> **Note:** A check that returns at once is called a guard clause. After it, the reader can forget that case.

## Coming Up With The Solution

### Example 1: a city with base 10, 2 a kilometre, up to 5 km, free from 300

An order of 350 from 6 km passes the least order, then stops at the distance: -1. The same order from 5 km goes past it and is free. An order of 200 from 5 km passes every check and costs 20.

**Why this example?** One order stops at each line, so the order of the checks can be seen.

### Brute force

Add a third nested block for the next city. It works until somebody wants to open a city while the program runs. No `if` can know that name.

### Optimal

Keep a small `City` with four numbers in a map inside the desk. `fee` looks the city up and goes through flat checks: not delivered, too far, free, and the sum at the end. This shape is right because the rule is one and the numbers are many: the rule stands in the code once, and the numbers are data. `openCity` adds an entry and never touches the rule.

```text
  DeliveryDesk                       City
  openCity(name, ...)  -- by name -> base
  fee(city, total, km)     0..*      perKm
                                     maxKm
                                     freeFrom
```

## Writing The Solution

Make one `DeliveryDesk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a question and the extra space is O(c).

Common mistake: Putting the check for a free delivery first because it looks easy. Then a large order from too far away gets 0, a promise nobody can keep.

**Send the special cases away first, and let the normal case stand alone at the end.**
