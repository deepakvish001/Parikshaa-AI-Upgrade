## Problem

**Read players from a table so that one record is always one object.**

```text
Input           Output
8               5
put p1 reds 5   1
put p2 reds 7   p1:5 p2:7
show p1         8
reads           10
team reds       1
add p1 3
add p1 2
reads
```

p1 is loaded by the first question. The two `add` commands work on that object, 5 + 3 + 2 = 10, with one read in all.

## Understand The Problem

- The two finders are two doors to the same record. If only one of them looks into the map, twins appear.
- The table may be newer than the object, but the object may hold work that is not written yet. So the loaded one wins.
- `forget` is how the program says: read afresh.

> **Note:** This is an identity map: id on the left, the one living object on the right.

## Coming Up With The Solution

### Example 1: a captain and a scorer

The captain gets player k4 by id and adds 6 to his 10 points. The scorer lists the team. The table still gives a row with 10. The map already has k4, so the scorer sees 16, on the captain's object.

**Why this example?** The old row arrives by the second door, and that is where twins are born.

### Brute force

Make a new player from each row. It needs no memory, but the captain's 6 points live in one object and the scorer looks at another.

### Optimal

Keep a map from id to player and send every row through one private method, `playerOf`. It returns the known object untouched or makes and keeps a new one. `byId` looks into the map first and saves the read. The map belongs to the object, not to the class, so two repositories stay apart.

```text
  PlayerRepository ------------> «interface» PlayerTable
  byId, ofTeam, forget           rowById, rowsOfTeam
      |                               |
      | id -> one object              | gives
      v  0..*                         v
    Player                          Row
    id, team, points                id, team, points
      ^
      |  the same object for everybody who asks
   The program
```

## Writing The Solution

Make one `PlayerRepository`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for byId, O(t) for a team of t players and the extra space is O(n) for n loaded players.

Common mistake: Refreshing the loaded object from each new row. It looks helpful, and it wipes out changes that nobody has saved.

**One record, one object, one place where it is made.**
