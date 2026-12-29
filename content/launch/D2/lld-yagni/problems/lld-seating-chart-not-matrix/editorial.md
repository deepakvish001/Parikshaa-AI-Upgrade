## Problem

**Keep track of who sits where in very large halls, where every person has at most one seat.**

```text
Input             Output
5                 ok
hall a 3 4        ok
seat a ravi 1 2   -
seat a ravi 2 3   2-3
row a 1
where a ravi
```

The second `seat` moves Ravi. His old seat in row 1 becomes free, so that row is empty and he is found at `2-3`.

## Understand The Problem

- Four calls are the whole contract. Not one of them needs a grid.
- Two of them start from a name, two from a row, so both directions are stored.
- A refusal changes nothing, not even a little.

> **Note:** The matrix was not badly written. It was made for all uses, and this chart is only one.

## Coming Up With The Solution

### Example 1: a hall with 2 rows of 3 places

Zoya sits at `1-3` and Meera at `1-1`. Row 1 gives `meera zoya`. Zoya asks for `1-1` and hears `taken`, so she is still at `1-3`. Meera leaves, Zoya asks again and hears `ok`. Now row 1 gives only `zoya`.

**Why this example?** It shows the order by place, a refusal without effect, and a seat that becomes free.

### Brute force

Keep the matrix and search all cells for a name. In a small room nobody notices. A hall of a million rows with a million places would need a million million cells for 2000 people.

### Optimal

Store people, not seats. One map leads from the name to the seat, the other from the row and place to the name. `seat` checks, then calls `leave`, then writes both maps. Because only `seat` and `leave` write, the two cannot drift apart. `row` builds a new list in the order of the places.

```text
  before:  SeatingChart --> Matrix (a cell for every seat)
                            get, set, fill, transposed, swapRows

  after:   SeatingChart
           spots: name -> (row, place)
           taken: row -> place -> name
           seat, placeOf, leave, row
```

## Writing The Solution

Make one `SeatingChart`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a person, O(k log k) for a row with k people and the extra space is O(people).

Common mistake: Freeing the old seat first and checking afterwards. A person who asks for a taken seat then has no seat at all.

**Design the class from the calls it gets, not from the shape of the thing it describes.**
