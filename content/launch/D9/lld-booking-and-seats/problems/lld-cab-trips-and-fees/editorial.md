## Problem

**Match riders with cabs, move each trip through its states and settle the fees.**

```text
Input                Output
10                   yes
cab c1 0 0           yes
cab c2 5 5           1
request mina 4 4 0   coming c2
show 1               yes
arrive 1             yes
start 1              -1
cancel 1 500         112
finish 1 10 4        finished c2
show 1               0
owes mina
```

The nearer cab gets the trip and takes the rider 6 units far. The cancel in the middle of the ride is refused with -1 and changes nothing.

## Understand The Problem

- A trip that was given up keeps its number and gets a new cab and a new clock.
- A fee is owed by the rider, so it lives longer than the trip that caused it.
- The service does not know why one cab is better than another; the rule does.

> **Note:** The states and the arrows between them are the real design here. Draw them first.

## Coming Up With The Solution

### Example 1: two drivers, one rider

At 0 cab a takes the trip. At 300 its driver gives up and cab b takes over. At 400 the rider cancels: b has had the trip for 100 seconds, so it is free. Had b arrived already, it would cost 50.

**Why this example?** It shows that the clock belongs to the present cab and not to the request.

### Brute force

Give each trip a handful of booleans and test them in every method. After giving up, `arrived` must be set back by hand, and one forgotten line lets a ride begin with no cab at the door.

### Optimal

`Trip` holds one state, its cab, the time it got it and the drivers who gave up; it works out its own cancel fee. `Cab` knows its place and its finished trips. `CabService` has one lookup that names the allowed states, and one method that finds a cab, used by the request and by giving up. The sums owed belong to one service object. A new way of matching is a new rule.

```text
 CabService ----------------> «interface» MatchRule
 request, arrive, start        score(distance, trips)
 finish, cancel, giveUp          ^            ^
 owed: rider -> rupees           |            |
     |           |              Near      Fair (the program's)
     | 0..*      | 0..*
     v           v
    Trip ------> Cab
    state, since  place, free, trips done
    gaveUp: 0..* Cab

 coming -> waiting -> riding -> finished
    \________\____> cancelled
```

## Writing The Solution

Make one `CabService`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c) for a match, O(1) for the rest, with c cabs and the extra space is O(c + t).

Common mistake: Treating giving up as a new request. The old driver is again the nearest and gets the trip back, or the number changes under the rider.

**One state, one place that checks it, and each memory with its owner.**
