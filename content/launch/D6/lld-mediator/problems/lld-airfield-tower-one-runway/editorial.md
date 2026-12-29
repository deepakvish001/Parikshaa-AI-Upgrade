## Problem

**Let one tower hand a runway to whoever needs it most at that moment.**

```text
Input                Output
10                   cleared
plane ai1 90 north   wait
plane go2 60 north   wait
plane uk3 30 north   ai1 | uk3 go2
land ai1             yes
land go2             runway
land uk3             parked
list north
leave ai1
state uk3
state ai1
```

ai1 gets the free runway. The needs of the others are 40 and 70, so uk3 goes first although it asked later.

## Understand The Problem

- Who has the runway and who waits is known only to the tower.
- How urgent an aircraft is, only the aircraft knows. The tower asks and never sees fuel.
- `onCleared()` is a call into code you do not know. It may come straight back to the tower.

> **Note:** The tower is a mediator with a scarce thing to give: planes never ask each other who goes first.

## Coming Up With The Solution

### Example 1: a small airfield in the hills

One plane is on the runway. A plane with need 30 and a drone with need 40 wait. The plane burns 20 and is at 50. The runway becomes free: the tower asks both, 50 and 40, and the plane goes. Had the tower noted 30, the drone would have gone.

**Why this example?** The answer to "who is next" changes without any call to the tower.

### Brute force

Every plane holds all others and compares needs itself. Each new plane must then be made known to everybody, and two planes may both think that they are next.

### Optimal

Keep the aircraft in order of asking and pick the largest need when a choice is due; a stable sort settles equal needs. One private method gives the runway: take the chosen one off the list, write it on the runway, call it last. Both `request` and `release` use it.

```text
   «interface»                          «interface»
      Tower   <------- asks --------     Aircraft
  request, release                      name, need
  cancel                                onCleared
      ^                                  ^      ^
      |                                  |      |
 ControlTower ---- onCleared ----->    Plane   Drone (the program's)
  onRunway: 0..1 Aircraft              burn, land, leave
  waiting:  0..* Aircraft              divert, state
```

## Writing The Solution

Make one `ControlTower`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(w log w) for a release and the extra space is O(w).

Common mistake: Calling `onCleared()` before the runway is written down. A drone releases inside that call, the tower does not know it yet and says no, and then notes a drone that is long gone. The runway stays blocked.

**Ask for facts when you decide, and finish your own state before you call anybody.**
