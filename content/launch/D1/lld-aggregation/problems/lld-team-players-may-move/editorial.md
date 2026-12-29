## Problem

**Keep a player in at most one team, and let him move or live on alone.**

```text
Input             Output
12                yes
player asha       yes
player bina       3
team lions 2      yes
team kites 2      kites
score asha 3      bina
sign lions asha   3
sign lions bina
goals lions
sign kites asha
where asha
players lions
goals kites
```

Asha signs for `kites`, so she leaves `lions`. The team's goals follow the players it has now.

## Understand The Problem

- A team has players but did not make them. They stay when it is disbanded.
- The link has two ends, and both must always say the same.
- Goals are a fact about the player. A team only adds them up.

> **Note:** This is aggregation with a two-way link.

## Coming Up With The Solution

### Example 1: a street cricket evening

`red` has one place and holds Ravi, `blue` has one place and is empty. Ravi signs for `blue`: `red` releases him, `blue` takes him. Then Om signs for `blue`: it is full, so Om stays as he was.

**Why this example?** It shows one move that works and one that is refused.

### Brute force

Keep the lists only in the teams. To find a player's team you must search all the teams, and a team would need to know all the others.

### Optimal

`Player` holds one team, `Team` holds a list. Only `sign` and `release` change the link, and each changes both ends. `sign` asks for the reasons to refuse first, then calls the old team's `release`. So no other code can break the pair.

```text
        0..1                       0..*
  Team <>------------------------- Player
  places                           goals
  sign, release, disband           score, goals
  players, goals                   team

  The link has two ends. sign and release
  change both; a player outlives his team.
```

## Writing The Solution

Make one `Team`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(p) for a signing and the extra space is O(p).

Common mistake: Taking the player out of the old team before looking for a free place, or clearing the list in `disband` and forgetting the players. The two ends then tell different stories.

**When a link has two ends, change both in one place, after all the checks.**
