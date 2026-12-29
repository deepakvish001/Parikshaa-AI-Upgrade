## Problem

**Let the shop pick one factory by the region's name and take the whole kit from it.**

```text
Input               Output
7                   1
north delhi         2
south kochi         diya laddu-6 shubh-diwali-asha
pack delhi asha 6   102
pack kochi ravi 6   180
open 1
price 1
price 2
```

The delhi kit costs 30 and 72, so 102. The kochi kit costs 80 and 100, so 180. The parts never mix.

## Understand The Problem

- A `KitFactory` makes three things that belong together. The shop never picks a single part.
- A price rule belongs to the sweet: free pieces to one class, started parts to the other.
- A region can get a new factory, but a packed kit is finished.

> **Note:** The map from region to factory is a registry. It holds makers, not ready goods.

## Coming Up With The Solution

### Example 1: one region with two suppliers in one day

Jaipur starts as north and a kit with 2 laddus costs 30 and 24, so 54. Then jaipur becomes south. The next kit with 2 pieces costs 80 and 50, so 130, and the first one still costs 54.

**Why this example?** It separates the moment of making from the moment of asking.

### Brute force

Store the region's name in the kit and write an `if` on it in `price`, in `open` and for the card. Three regions mean three branches at each place. A region that is added while the program runs has no branch.

### Optimal

Write the lamp, sweet and card classes, and one factory class for each family. `KitShop` keeps a map of factories and a list of kits. `pack` looks the factory up once and takes all three parts from it. After that the kit works alone with its own objects. A new region is a new factory, and the shop does not change.

```text
  KitShop ----- region ----> «interface» KitFactory
  addRegion, pack             makeLamp, makeSweet, makeCard
  addSweets, price, open        ^         ^          ^
     |                          |         |          |
     | 0..*                NorthKits  SouthKits  OwnKits (the program's)
     v
    Kit ---> Lamp   Diya, Vilakku
        ---> Sweet  Laddu, MysorePak
        ---> Card   Greeting
```

## Writing The Solution

Make one `KitShop`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for each command and the extra space is O(r + k) for r regions and k kits.

Common mistake: Keeping the name in the kit and looking the factory up again later. The price of a packed kit then changes when somebody replaces the region's factory.

**Look the factory up once, when you create, and keep what it made.**
