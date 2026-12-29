## Problem

**Spread one description and one `change` over a chain of classes, so that each level looks after its own value only.**

```text
Input                  Output
8                      b1 2 seats:72 berths:60
sleeper b1 72 60       yes
card b1                seats:50 berths:40 degrees:18
ac a1 50 40 22         no
change a1 degrees 18   s1 1 seats:90
describe a1
coach s1 90
change s1 berths 10
card s1
```

`b1` has two levels and two lines. `a1` has three, and `degrees` was handled by the lowest. `s1` ends at the top, where nobody knows `berths`.

## Understand The Problem

- The top line comes first, so a level adds after its parent has answered.
- The top class answers `false` for a key it does not know: that is the end of the chain.
- Seats against berths is a rule of the first level that knows both.

> **Note:** The list starts at the top and grows on the way down; a key goes up until a level knows it.

## Coming Up With The Solution

### Example 1: `change("seats", 6)` on an ac coach with 9 seats and 7 berths

`AcCoach` does not own `seats` and passes it to `SleeperCoach`. That level sees 6 below 7 berths and answers `false`. `Coach`, which would have allowed 6, is never asked.

**Why this example?** A rule in the middle works only when nobody jumps over it.

### Brute force

One class with all values and a `kind`. Each method asks for the kind, and a fourth level written by somebody else has nowhere to go.

### Optimal

In `describe`, take the parent's list and add a line. In `change`, handle your key, refuse what breaks your rule, pass the rest up. `card` stands once in `Coach` and calls `describe()` of the object, so it counts lines of levels it has never seen.

```text
   Coach          seats      describe, change, card
     ^
     |
   SleeperCoach   + berths   describe: parent's + own line
     ^                       change: own key, else the parent
     |
   AcCoach        + degrees  the same shape
     ^
     |
   RoyalCoach     + lamps    (the program's)
```

## Writing The Solution

Make one `Coach`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) for a call on a coach with k levels and the extra space is O(k) for a coach.

Common mistake: Calling the grandparent by name, because the key belongs to it. It looks shorter, and it skips the rule of the level between.

**Do your own part and pass the rest to your parent, never past it.**
