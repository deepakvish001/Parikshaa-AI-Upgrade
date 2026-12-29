## Problem

**Let the kinds of two objects together choose the rule, without a single question for a class.**

```text
Input          Output
7              hit 0 14
rock r1 6      boom 4 0
ship asha 20   gone
mine m1 5      4
meet r1 asha
meet asha m1
meet m1 asha
life asha
```

The rock costs the ship 6, then the mine costs it 10, so 4 is left. A mine without life does not collide again.

## Understand The Problem

- A normal call looks at the class of one object only, the one before the dot.
- In `Rock.meet` the kind of this object is known, and the kind of the other is not.
- There are nine calls for three kinds, but only six rules, because the order does not matter.

> **Note:** Methods with one name for several argument types do not help. The compiler picks among them by the type of the variable, and here that is always `SpaceObject`.

## Coming Up With The Solution

### Example 1: a mine is asked about a ship

`mine.meet(ship)` runs in `Mine` and calls `ship.meetMine(mine)`. That runs in `Ship`, and now both kinds are known. With shield 9 and power 2 the ship keeps 5, and the word is `boom`.

**Why this example?** You can count the two steps: one call for each unknown kind.

### Brute force

Write one function that checks the class of `a` and then the class of `b`. Three kinds make nine branches in one place, and a cloud from outside falls through all of them.

### Optimal

`meet` is one line in every class: hand yourself to the other through the method that carries your kind in its name. Each rule is written once, in one of the two classes; the other class hands the call back, as `Mine.meetShip` does. Life and `lose` are the same for all three, so a small base class holds them. For two rocks read both lives first and change them after.

```text
                 «interface»
                 SpaceObject
        life, lose, meet(other)
        meetRock, meetShip, meetMine
        ^        ^       ^        ^
        |        |       |        |
      Rock     Ship    Mine     Cloud (the program's)

  rock.meet(x) --> x.meetRock(rock) --> the rule for rock and x
```

## Writing The Solution

Read the input, call `meet`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a collision and the extra space is O(1).

Common mistake: Writing the rule for ship and mine in both classes. Someone changes one copy, and then it matters who is asked first.

**When two kinds decide, make two calls.**
