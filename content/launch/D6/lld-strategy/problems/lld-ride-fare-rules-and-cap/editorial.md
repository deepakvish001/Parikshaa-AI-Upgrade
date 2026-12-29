## Problem

**Choose a fare for each ride by the first rule that fits, and let caps and surges go around any fare.**

```text
Input                           Output
9                               usual 70
fare day km 20 10               evening 105
fare late surge day 50          capped
desk day                        evening 100
rule evening late hours 18 23   usual 70
ride 5 20 12 park
ride 5 20 18 park
cap evening 100
ride 5 20 22 park
ride 5 20 23 park
```

At noon no rule fits and the usual fare gives 70. At 18 the evening rule gives 105. The cap makes 100 of it, and at 23 the rule has ended.

## Understand The Problem

- A condition says whether, a fare says how much. Neither knows the other.
- `Surge` and `Capped` are fares and hold a fare, so they can be put around anything, also around each other.
- The order counts twice: among the rules, and between surge and cap.

> **Note:** Here two patterns work together. Strategies are chosen by rules, and decorators are wrapped around them.

## Coming Up With The Solution

### Example 1: one auto and two rules

The fare is 10 per km. The rules school and market both use it, and school is capped at 50. For 8 km school costs 50 and market costs 80. A second cap of 70 on school changes nothing.

**Why this example?** Two rules with one object show where the cap must live.

### Brute force

Write everything into `charge`: hours, distance, kind of fare, surge, cap. It answers in the same time. But with two fares, three conditions and two extras the branches multiply, and the program's `RoundUp` has no branch at all.

### Optimal

The desk holds pairs of a condition and a fare, in order, and takes the first pair that fits. `capRule` changes only the pair: its fare becomes a new `Capped` around the old one. So the shared object stays as it was, and two caps are two wrappers, of which the smaller decides. Nothing in the desk asks what kind of fare it holds.

```text
   FareDesk ---- usual -----------> «interface» Fare <-----------+
   addRule, dropRule,               price(ride)                  |
   capRule, charge                   ^      ^                    |
      | 0..*                         |      |                    |
      v                              |      +-- Surge ---- 1 ----+
    rule (name) -- fare ---> Fare    |      +-- Capped --- 1 ----+
      |                              |      +-- RoundUp -- 1 ----+
      +-- condition --+         PerKm, PerMinute  (the program's)
                      v
        «interface» Condition <--- HoursBetween, LongerThan,
        matches(ride)              InArea (the program's)
```

## Writing The Solution

Make one `FareDesk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r) for a ride and the extra space is O(r).

Common mistake: Giving `Fare` a field for the cap and setting it in `capRule`. The rule you meant is right, and every other place with this object is wrong in silence.

**Add to an object by wrapping it, not by changing what others also hold.**
