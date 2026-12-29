## Problem

**Let a match change its status only as its score allows.**

```text
Input                    Output
8                        yes
knockout m1 pune delhi   yes
move m1 PLAYING          FINISHED ABANDONED
goal m1 pune             no
allowed m1               yes
move m1 EXTRA_TIME       FINISHED 1-0 0-0 pune
move m1 FINISHED         -
show m1
allowed m1
```

pune leads 1-0, so EXTRA_TIME is refused and FINISHED is allowed. The winner is pune, and a finished match has no move left.

## Understand The Problem

- The status alone is not enough: from `PLAYING` the way depends on the goals and on `knockout`.
- The shootout has a count of its own. The score stays level for ever once it starts.
- A goal can be taken back, so what was allowed a moment ago may not be allowed now.

> **Note:** A move with a condition is called a guarded move.

## Coming Up With The Solution

### Example 1: a semi-final

1-1 in a knockout: only extra time. There delhi scores, so FINISHED is open. The goal is taken back, and now only SHOOTOUT is. pune scores once there: finished, score 1-1, shootout 1-0, winner pune.

**Why this example?** The same status opens two different doors, and the goal that is taken back changes which one.

### Brute force

Write `finish`, `startExtra` and `startShootout` with their own checks, and repeat all the checks in `allowed`. The scoreboard then offers a move that the match refuses.

### Optimal

`allowed()` looks at the status and the counts and builds the list afresh. `moveTo` has no rule of its own, it only looks into that list. One private method picks the count of the present status for both `goal` and `cancelGoal`. A new rule is then written in one place.

```text
  Match ---------------------------> «enum» Status
  - home, away, knockout        1
  - goals, shootout goals
  + allowed(), moveTo(status)   + goal(team), cancelGoal(team)
  + score(), shootout()         + winner()

  SCHEDULED --> PLAYING --[knockout, level]--> EXTRA_TIME
                  |                             |      |
        [league or not level]          [not level]  [level]
                  v                             v      v
               FINISHED <--------------------- . <-- SHOOTOUT
                                                 [not level]
```

## Writing The Solution

Make one `Match`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a call and the extra space is O(1).

Common mistake: Keeping a flag such as "level" and setting it when a goal falls. The goal that is taken back is forgotten, and the match ends without a winner.

**What can be worked out from the state should be asked, not stored.**
