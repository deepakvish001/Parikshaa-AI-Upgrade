## Problem

**Serve requests in one direction until nothing is ahead, one small step per call.**

```text
Input        Output
11           yes
new 9 0      yes
board hall   no
press 3      3 up
call 5 up    hall 3
press 12     open 3
go 3         5
step         hall 5
waiting      5 up
go 3         5 up
where        idle 5
step
```

The first lift rises through 1 and 2 to 3, opens, and goes on to 5. It stays there with the direction `up` until a step finds no request.

## Understand The Problem

- A request is a floor and a kind. With the floor alone, the lift cannot know whom to leave standing.
- `ahead` looks at every kind of request, because even a `down` call above is a reason to go on.
- The requests go first, the news to the panels comes last. A panel may press a button at once.

> **Note:** The lift knows only the interface `Panel`; what a board or a robot does is their business.

## Coming Up With The Solution

### Example 1: a hostel lift in the morning

The lift is at 2 going up. Floor 4 has a `down` call, floor 6 a press. At 4 something is ahead, so it passes. At 6 it opens. Now nothing is ahead and 4 is behind, so it turns, moves to 5 and 4, and opens.

**Why this example?** The same floor gets two answers, and only `ahead` differs.

### Brute force

Keep a list of floors and always go to the nearest. It is short, but directions are lost, and people far away can wait for ever.

### Optimal

Keep a map from floor to its open kinds. `step()` reads like the rules: idle, open, or move. Small private methods answer whether something is ahead and where to turn, so each rule stands in one place, and nobody outside can touch the map.

```text
   Lift ------------------------> «interface» Panel
   press, call, step       0..*    opened(lift, floor)
   floor, direction, waiting          ^          ^
     |                                |          |
     | floor -> open kinds          Board      Robot
     v                             (prints)  (presses a button)
   { 3: inside, up }              both are the program's own
   { 7: down }
```

## Writing The Solution

Make one `Lift`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r) for a step and the extra space is O(r).

Common mistake: Calling the panels in the middle of the change. A panel that presses this floor again then has its request wiped out.

**Finish changing your own state before you tell anybody about it.**
