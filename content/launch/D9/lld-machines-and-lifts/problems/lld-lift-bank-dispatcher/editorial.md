## Problem

**Let the bank own the lifts and let a separate object choose among them.**

```text
Input       Output
11          1
bank 2 10   1
call 4      0
call 4      1
call 12     2
tick 4      1
call 1      1
call 5      2
rule busy   1@4:5,9 2@0:1,3
call 9
call 3
show
```

In the second sample the rule takes turns: 1, 2, 3 and 1 again. When lift 1 goes out, its two floors go through the same rule and reach lifts 2 and 3.

## Understand The Problem

- Choosing and moving are two jobs. The rule changes often, the movement never.
- A view is a copy. The dispatcher can sort it, empty it or keep it.
- The answer is a wish. Only the bank knows which lifts are in service.

> **Note:** `takeOut` uses `call` again, so the check, the rule and the refusal are written once.

## Coming Up With The Solution

### Example 1: two lifts in a clinic

Lift 1 has the stops 4 and 6, lift 2 has none. Lift 1 needs a repair. The bank marks it as out, takes `4, 6` away and calls both floors. The rule sees only lift 2, which now holds 4 and 6.

**Why this example?** The rule never hears of the repair; it simply gets one view less.

### Brute force

Write the rules as an `if` inside `call`. Two rules fit well. The third means changing a class that also moves lifts, and a rule from outside cannot be used.

### Optimal

Put each rule in a class with `choose`. Keep a small class for a real lift, which moves itself and makes its own view. The bank looks for a lift already on its way, asks once, checks the id and adds the stop.

```text
  LiftBank -----------------------> «interface» Dispatcher
  call, tick, views          1        choose(floor, views)
  setDispatcher                          ^      ^      ^
  takeOut, putBack                       |      |      |
     |                          NearestLift LeastBusy  the program's:
     | 1..*                                            Turns, Last, Fixed
     v
    Car  -- makes a copy -->  LiftView
    id, floor, stops,         id, floor, stops
    in service
```

## Writing The Solution

Make one `LiftBank`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c · s) for a call and the extra space is O(c · s).

Common mistake: Building the view around the real list of stops. Everything works until a rule sorts or empties that list, and then people wait for a lift that has forgotten them.

**Give a stranger's object copies, and check what it gives back.**
