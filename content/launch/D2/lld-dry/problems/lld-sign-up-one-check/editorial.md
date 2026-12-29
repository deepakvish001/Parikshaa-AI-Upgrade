## Problem

**Make one place for the checks that three desks share, and let new rules join there.**

```text
Input            Output
6                ok
player asha 14   taken
coach asha 5     blocked
block ravi       fresh
player ravi 15   asha
coach meena 1
members
```

`asha` is a member after the first line, so the coach desk answers `taken`. The rule added by `block` refuses `ravi`, and `meena` with 1 year is `fresh`.

## Understand The Problem

- The three desks differ in one line only: their own check.
- Order matters: length, members, added rules, own check.
- Only a sign-up that nobody refuses changes the club.

> **Note:** DRY means "do not repeat yourself": one rule has one home.

## Coming Up With The Solution

### Example 1: a guest with a digit in the name

Add `nodigits`, then send `sam4` to the guest desk with 9 days. The name is long enough and new. The rule answers `digits`, so the desk never gets to `long`. With `samir` and 9 days the rules are quiet, and the desk says `long`.

**Why this example?** It shows which part is shared and which part belongs to the desk.

### Brute force

Paste the loop over the rules into `player`, `coach` and `guest`. The output is right as long as all three copies stay the same. One forgotten copy opens a side door into the club.

### Optimal

Write one private method that does the shared checks and adds the member. A desk works out its own word and hands it over. `Club` keeps the rules in a list, so a rule is added once and no desk knows how many there are.

```text
  Club ----------------------> «interface» Rule
   player(name, age)    0..*    refuse(name)
   coach(name, years)            ^        ^
   guest(name, days)             |        |
   addRule(rule)              Blocked  NoDigits
   members()                  (the program's own)
   - join(name, own)
       ^ used by player, coach and guest
```

## Writing The Solution

Make one `Club`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m + r) for a sign-up and the extra space is O(m + r).

Common mistake: Pulling out only the two old checks and pasting the new loop into each desk. The repetition is back at once.

**When one rule changes, one place in the code should change.**
