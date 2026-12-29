## Problem

**Let the desk price a parcel in any zone, known or not.**

```text
Input               Output
6                   yes
city town 40        yes
state coast 60 25   40
charge town 800     110
charge coast 1200   town
cheapest 800        -1
charge moon 100
```

The city takes 40 for 800 grams, the state zone 110 for 1200. The city is the cheapest for 800, and `moon` gives -1.

## Understand The Problem

- A zone knows its own prices and weight limits. The desk knows none of them.
- `charge` and `cheapest` ask the same method, so they can never disagree.
- The desk owns two rules: names are unique, and the earlier zone wins a tie.

> **Note:** This is open/closed with one object for each rule, which is also called strategy.

## Coming Up With The Solution

### Example 1: two zones on a rainy day

A hill zone with rate 20 and a city zone with 45. For 2000 grams they answer 40 and 45, so the hill wins. Then `rain 10` makes the hill answer 50, and the city wins.

**Why this example?** Nobody told the desk about the rain. It noticed because it asked again.

### Brute force

Put an `if` for each zone name into `charge`, and compare the known names in `cheapest`. Every new zone changes both methods, and a zone that somebody else wrote cannot be used.

### Optimal

Move each rule into its class. The desk keeps the zones by name in the order of adding. `charge` passes the question on, and `cheapest` walks over all zones and keeps the lowest price seen; only a strictly lower one replaces it, so ties go to the earlier zone.

```text
         «interface»
            Zone <--------------- ShippingDesk
        name, charge      0..*    addZone, charge, cheapest
        ^     ^     ^
        |     |     |
  CityZone StateZone HillZone (the program's)
```

## Writing The Solution

Make one `ShippingDesk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a price, O(z) for the cheapest and the extra space is O(z).

Common mistake: Storing prices in the desk. A stored price is right on the day it was asked, and the zone may change its mind later.

**Give each rule a home of its own, and ask it every time.**
