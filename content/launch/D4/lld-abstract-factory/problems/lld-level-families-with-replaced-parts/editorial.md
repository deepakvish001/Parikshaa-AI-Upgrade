## Problem

**Build a factory that passes its calls on to a parent factory and replaces single parts.**

```text
Input               Output
10                  bear grass
kit forest          bear 30
kit snow            bear beaten honey
kit level 1         bear grass
replace 3 enemy 2   10
room 3
look
hit 20
hit 30
look
coins
```

The level takes the enemy from the snow kit and the rest from the forest. The bear needs 50, and 20 and 30 are just enough.

## Understand The Problem

- `LevelKit` has the same interface as the worlds, so a level can be the parent of a level.
- What a level stores is where each part comes from, not the part.
- A room holds finished objects. A change of the kit shows only in what is made afterwards.

> **Note:** Passing a call on to another object is delegation. It lets a level inherit while the game runs, which a subclass cannot.

## Coming Up With The Solution

### Example 1: a night level on top of a day level

Day follows the forest and night follows day. Night replaces the ground with ice. Then day replaces the enemy with a bear. A new night room now has a bear on ice, and a hit of 21 takes 10, so 40 is left.

**Why this example?** One part is night's own and one comes down through two levels.

### Brute force

Copy the three makers of the parent when a level is created. The lookup is short, but a parent that changes later leaves its levels behind. With up to 60 kits somebody must find all that hang on it. A subclass for each mixture is worse: two worlds and three parts already give 8.

### Optimal

Keep the parent and three sources in `LevelKit`, all equal to the parent at first. `makeEnemy` asks the enemy's source, and the same holds for the other two. Replacing sets one source, restoring sets it back to the parent. `Room` takes a kit, asks it at the moment of need, and never knows how deep it is.

```text
              «interface» WorldKit <------------------+
        makeEnemy, makeGround, makePrize              |
          ^        ^        ^           ^             |
          |        |        |           |             |
     ForestKit  SnowKit  the program's  LevelKit      |
                         kit            enemyFrom ----+
                                        groundFrom ---+
     Room ------> WorldKit              prizeFrom ----+
     look, hit    (which one,
     coins         it never asks)    makes: Enemy, Ground, Prize
```

## Writing The Solution

Make one `LevelKit`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d) for a part, d levels deep and the extra space is O(k) for k kits.

Common mistake: Storing the source that the parent uses now, or an enemy that is already made. Both freeze a moment, and a beaten enemy comes back with strength 0.

**To inherit from an object, ask it at the time of the call and do not copy it.**
