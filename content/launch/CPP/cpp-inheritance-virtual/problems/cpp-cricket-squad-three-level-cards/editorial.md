## Problem

**How do you build three kinds of card so that one `play` method serves all of them?**

```text
Input      Output
3          cards 1
1 3 7      points 95
2 1 30 2   7 fifty
4 1        7 both ways
           all+bowl 95
           AllRounder leaves 7
           Bowler leaves 7
           Player leaves 7 95
           cards 0
```

The all-rounder adds runs, wicket points and the bonus, so both cheer lines appear. When the program ends, the three destructors run from the child upward.

## Understand The Problem

- The squad only knows `Player` pointers.
- `points` and `cheer` are asked from inside `play`.
- The total belongs to `Player` alone.

> **Note:** the fifty rule looks at one match, never at the total.

## Coming Up With The Solution

### Example 1: a bowler with three wickets

A bowler makes 4 runs and takes 3 wickets. `play` calls `points`, and the object is a `Bowler`, so its version runs: it asks `Player::points` for 4 and adds 75. The result 79 is added to the total and printed. It is at least 50, so `cheer` runs. The bowler did not change it, so the base version prints the fifty line.

**Why this example?** the bowler changed one step and got the other for free.

### Brute force

Keep a type number and write `if` chains in one class. It runs, but every new kind of card means editing every chain, and it is easy to forget one.

### Optimal

Let `Player::play` hold the steps: work out the points, add them, print, and cheer if needed. Make `points` and `cheer` virtual and `protected`, so only the family can use them. `Bowler` and `AllRounder` override them and call the parent version first. A virtual destructor lets `unique_ptr<Player>` destroy the whole object, child part first. Only `Player` counts cards, so no card is counted twice.

## Writing The Solution

Make one `AllRounder`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * q) and the extra space is O(q).

Common mistake: overriding `cheer` without calling the parent's, or skipping a level with `Player::points` in the all-rounder.

**The base fixes the order of work, and each child adds only its own difference.**
