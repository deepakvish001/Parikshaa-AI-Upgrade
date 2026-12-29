## Problem

**Run a match through fixed steps, let a kind say no at three of them, and announce every result once.**

```text
Input                        Output
7                            3-1
play kites lions 2 1 0 2 1   2-2
play lions foxes 1 2 2       0-4
kind knockout                replay
play foxes kites 1 0 4       4
play foxes bears 2 1 0 0 1   1
points kites
points lions
```

The league win gives 3 points and the draw 1 each. The knockout win gives 1. The last match is equal over both parts, so it is a `replay` and the table stays as it is.

## Understand The Problem

- The hooks return a yes or a no. They change nothing.
- The base class alone touches the table, so no kind can give points for a match that did not count.
- `mayGoOn` sees the score before the part, because that is what the referee knows then.

> **Note:** A kind can add a rule, but it cannot change the order of the rules.

## Coming Up With The Solution

### Example 1: a hostel's volleyball evening

The kind stops when one side leads by 5. The parts are 3 to 1, 4 to 1 and 2 to 2. Before part 2 the lead is 2, before part 3 it is 5, so the answer is no. The result is `abandoned`, it is announced, and nobody gets points.

**Why this example?** The question comes before each part, so the third part is never counted.

### Brute force

Copy `play` into each kind and put its own checks inside. The league copy forgets to announce, the knockout copy gives points before it sees the draw, and a third kind must choose which copy to start from.

### Optimal

`play` finds the result in one private method with early returns, then announces it. So there are four ways to a result and one place for the announcement. The hooks default to yes, and a kind writes only the rule it cares about. `GateDay` adds one question and keeps the rule of `KnockoutDay` without knowing it.

```text
     MatchDay «abstract» -----------------> Table
     play(home, away, goals)   fixed        add(team, points)
     winPoints()               must be written
     mayStart, mayGoOn, accepts    hooks: yes
     announce(result)              hook: nothing
          ^                 ^
          |                 |
      LeagueDay         KnockoutDay   accepts: no draw
          ^                 ^
      LimitDay          GateDay       (the program's)
      mayGoOn           mayStart
```

## Writing The Solution

Make one `MatchDay`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) for a match and the extra space is O(1).

Common mistake: Handling the draw by writing `play` again in `KnockoutDay`. Alone it works. Built upon, it answers `replay` for a match that should never have started.

**A hook answers a question; the base class decides when to ask and what the answer means.**
