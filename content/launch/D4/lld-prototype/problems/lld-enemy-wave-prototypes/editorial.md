## Problem

**Spawn enemies as changed clones of a prototype and count them by origin.**

```text
Input               Output
5                   yes
wave wolf 10 3      wolf 10 5
spawn wolf fast 2   wolf 10 5
show 1              1
made wolf           1
alive wolf
```

The wolf's speed is 3 in the prototype and 5 in its clone. Only the clone is an enemy, so both counts are 1.

## Understand The Problem

- The spawner knows the order, clone and then change; what the change does is not its matter.
- `origin` says where an enemy comes from, `title` only what the player reads.
- A split copies the enemy of this moment, not the prototype of the wave.

> **Note:** This is the prototype pattern with one step after the clone, given as an object with `apply`.

## Coming Up With The Solution

### Example 1: two bats in a cave

A wave `bat` has health 6. The first clone is renamed `king`, the second is hurt by 1. The `king` takes 2 damage and splits: the new one is a `king` with 4. Made from `bat`: 3. If the first `king` falls, 2 are alive.

**Why this example?** It has a new name, a wound and a split, the three things that can break a count.

### Brute force

One class for each variant, or one constructor call with a long list of values, and counters moved by hand. Each new variant adds code, and a counter forgotten in one place stays wrong for good.

### Optimal

`Enemy` clones itself with all fields, the origin too. `Spawner` holds a map of private prototypes and a list of the enemies it returned. A spawn is always the same three steps, so a new kind of change needs no new line. Counting asks the living objects, and nothing has to be kept in step.

```text
   Spawner -----------------> Enemy
   addWave(prototype)   0..*  origin (fixed), title, health, speed
   spawn(origin, change)      rename, setSpeed, hurt
   split(enemy)               clone()
   made, alive
      |                       «interface» Change
      '---------------------> apply(enemy)
                                ^      ^      ^
                             Faster  Weaker  Named (the program's)
```

## Writing The Solution

Make one `Spawner`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for spawn and split, O(e) for a count and the extra space is O(e + w) for e enemies and w waves.

Common mistake: Changing the prototype and cloning it then. The first enemy is right, the second has two changes, and the wave grows stranger with each spawn.

**Never touch the prototype: change the clone, and let the clone remember where it came from.**
