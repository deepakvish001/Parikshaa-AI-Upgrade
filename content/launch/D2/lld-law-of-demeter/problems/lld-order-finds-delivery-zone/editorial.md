## Problem

**Let an order learn its zone from the buyer alone, and freeze it when it ships.**

```text
Input               Output
9                   0 -1
customer asha       4 120
order o1 asha 500   yes
ask o1              no
city pune 4         4 120
home asha pune
ask o1
ship o1
ship o1
ask o1
```

Without a home the answer is 0 and -1. After the move to Pune it is 4 and 120. The second `ship` is refused.

## Understand The Problem

- `Zoned` is one small promise that a city, a home and a buyer can all keep.
- "Now" means: ask again at every question, never copy the number.
- Shipping is the only moment when a copy is right, because the rule says so.

> **Note:** Each object talks only to its direct neighbour. The chain is still there, but no single class knows all of it.

## Coming Up With The Solution

### Example 1: a sweet shop

A customer lives in a city of zone 3, price 200: fee 90. The city becomes zone 1: fee 30. The order ships. The city becomes zone 6: the order still says 1 and 30.

**Why this example?** The two changes of the city look alike, but only the first comes before the shipping.

### Brute force

Keep the long walk and add checks for `Village` and `Counter`. Then `Order` changes whenever a home or a buyer changes, though its own job has not.

### Optimal

`CityHome` asks its city, `Customer` asks its home, `Order` asks its buyer. `Order` holds one extra number, the zone of the shipping, with 0 for "not shipped yet".

```text
                 «interface» Zoned: zone()
      ^            ^            ^           ^          ^
      |            |            |           |          |
     City       CityHome     Customer    Village    Counter
     setZone       |          moveTo      (the program's)
      ^            |            |  0..1 home: any Zoned
      +--- asks ---+            +--> Zoned

   Order ---- asks ----> Zoned (the buyer)
   zone, fee, ship
```

## Writing The Solution

Make one `Order`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a command and the extra space is O(1) for an object.

Common mistake: Copying the zone early, in the order or in the customer, to save the walk. The copy is wrong as soon as someone moves or a city gets a new zone.

**Ask your neighbour, and let the neighbour ask his.**
