## Problem

**Keep each account's owner on a circle of servers, and at each change name exactly the accounts whose owner is another one now.**

```text
Input        Output
10           moved 0
101 2        asha jamun
join jamun   ravi jamun
put asha     nita jamun
put ravi     mohan jamun
put nita     vijay jamun
put mohan    nita jamun -> sal
put vijay    ravi jamun -> sal
join sal     vijay jamun -> sal
join ashok   moved 3
leave sal    asha jamun -> ashok
             mohan jamun -> ashok
             moved 2
             nita sal -> ashok
             ravi sal -> jamun
             vijay sal -> jamun
             moved 3
```

`sal` comes with points at 13 and 35 and takes the accounts just before them. When it goes, they do not all go to one server: `ravi` goes to `jamun` and `nita` to `ashok`.

## Understand The Problem

- A join only fills the newcomer; no account moves between two old servers.
- A leave only empties the one who goes; everybody else keeps what they have.
- Each line of the list is data to copy, so a short list is the whole purpose of the circle.

> **Note:** A point can be hidden behind another server's point on the same position. It owns nothing, but it is there, and it counts again when the other one leaves.

## Coming Up With The Solution

### Example 1: the hidden point

`b` and `a` both stand on 30. An account at 25 belongs to `a`. When `a` leaves, it belongs to `b`, at the same position, and not to the next point at 60.

**Why this example?** A dict with one name for each position forgets `b`, and the account goes to a wrong server.

### Brute force

Walk from every account on the old circle and on the new one, and compare. With 1000 accounts and up to 1013 steps that is a million steps for one change.

### Optimal

Keep a sorted list of pairs (position, name). The sorting settles the tie by itself, and no hidden point is lost. A leave looks only at accounts of the leaver; a join asks for each account whether its owner is now the newcomer. Then the moved ones are sorted by key.

## Writing The Solution

Make one `Ring`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k log p) for join, O(own · log p) for leave, for p points and the extra space is O(k + p).

Common mistake: Handing all accounts of a leaver to one neighbour. That is right with one point each. With many points it would load one server with everything, which is just what many points are meant to avoid.

**On a ring a change touches only the pieces next to the points that came or went.**
