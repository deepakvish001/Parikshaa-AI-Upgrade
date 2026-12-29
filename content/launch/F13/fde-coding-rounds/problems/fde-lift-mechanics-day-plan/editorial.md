## Problem

**Place the calls one by one into the mechanics' days, exactly as the dispatcher does, and say why some are left.**

```text
Input
1
{"calls": [{"id": "L-31", "area": "Guindy", "skill": "door", "minutes": 30, "from": "09:00", "to": "12:00", "stuck": false}, {"id": "L-12", "area": "Adyar", "skill": "motor", "minutes": 45, "from": "09:00", "to": "11:00", "stuck": false}, {"id": "L-40", "area": "Guindy", "skill": "door", "minutes": 20, "from": "10:00", "to": "12:30", "stuck": true}, {"id": "L-55", "area": "Adyar", "skill": "rope", "minutes": 60, "from": "09:00", "to": "15:00", "stuck": false}], "mechanics": [{"name": "Arul", "base": "Adyar", "skills": ["motor"], "from": "09:00", "to": "13:00"}, {"name": "Bhavna", "base": "Guindy", "skills": ["door", "motor"], "from": "09:30", "to": "17:00"}], "travel": {"Adyar": {"Adyar": 5, "Guindy": 25}, "Guindy": {"Adyar": 25, "Guindy": 5}}}

Output
{"days": {"Arul": [["L-12", "09:05"]], "Bhavna": [["L-40", "10:00"], ["L-31", "10:25"]]}, "left": [{"id": "L-55", "why": "skill"}]}
```

In sample 1 the stuck call takes 10:00 with Bhavna. Therefore `L-31` cannot stand before it and begins at 10:25.

## Understand The Problem

- The window is about the beginning of the work only.
- The way home counts like the drive to a next call.
- `left` has two reasons, because they need two different phone calls: one to the customer, one to another firm.

> **Note:** This is not the best possible plan, and you should say so. It is the plan that Mr. Karim can check, and that comes first.

## Coming Up With The Solution

### Example 1: a day from 9 to 11, one call at 10 beside the base, and a new one 20 minutes away

The gap before 10: there at 9:20, 15 minutes of work, 9:35, back by 9:55. It fits. With 25 minutes of work he would be back at 10:05, too late; then only the gap after the first call is left.

**Why this example?** Both checks appear, and one of them fails by five minutes.

### Brute force

For each call go through its window minute by minute and ask every mechanic whether he can begin just then. The first minute with a yes is the answer. It is slow, but nobody can doubt it.

### Optimal

Hold each day as a list with the base at both ends. For each gap there is one earliest beginning: the later of the window's start and the arrival. Check the window's end and the next stop, and collect tuples of beginning, detour and name. The smallest one wins and is put into the list at that place.

## Writing The Solution

Read the input, call `plan_day`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c · (c + m)) for c calls and m mechanics and the extra space is O(c + m).

Common mistake: Adding calls only at the end of the day. Calls are taken by urgency and not by time, so free hours lie in front of many placed calls.

**Follow the customer's own rule first, make each decision visible, and improve the plan later.**
