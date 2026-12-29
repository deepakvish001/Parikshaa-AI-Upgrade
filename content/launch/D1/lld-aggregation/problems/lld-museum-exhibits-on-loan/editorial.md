## Problem

**Run rooms that belong to the museum and exhibits that do not.**

```text
Input              Output
12                 yes
piece vase 500     yes
piece coin 40      yes
open east 2        yes
open west 1        540
show vase east 3   yes
show coin east 5   500
value east         vase
move coin west     0
value east         coin
day 3
value east
day 9
```

The vase's last day is 3, so `day 3` gives it back. The move changed the coin's room, not its last day.

## Understand The Problem

- Rooms are made inside the museum and end there.
- Exhibits come from outside, change outside, and go back as the same objects.
- The last day belongs to the loan, not to the exhibit and not to the room.

> **Note:** One class can hold both kinds of parts: composition for rooms, aggregation for exhibits.

## Coming Up With The Solution

### Example 1: a village fair with one tent

The tent has two places. A lamp worth 50 comes until day 2 and a clock worth 80 until day 6. The value is 130. The owner now says the lamp is worth 70: the value is 150. On day 2 the lamp goes home and 80 is left.

**Why this example?** The price changes outside, and one loan ends before the other.

### Brute force

Copy the name and the value into the room. The first new price makes the sum wrong, and at the end you have no object to give back.

### Optimal

A `Room` keeps loans: a reference to the exhibit together with its last day. It asks for the value only when somebody wants the sum. `Museum` keeps the rooms and looks at every refusal before it changes anything. Closing a room first gives the loans back.

```text
          1          0..*
  Museum <#>-------------- Room
  openRoom, show           places
  move, endDay               <>
  closeRoom, value           |
                             | 0..*  (with its last day)
                             v
                        «interface»
                          Exhibit
                          name, value
  <#> composition: the room ends with the museum
  <>  aggregation: the exhibit goes home
```

## Writing The Solution

Make one `Museum`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(e) for a call and the extra space is O(e).

Common mistake: Treating the exhibits as if they were part of the room. Then closing the room makes other people's property disappear.

**For each part, ask who made it: that one decides when it ends.**
