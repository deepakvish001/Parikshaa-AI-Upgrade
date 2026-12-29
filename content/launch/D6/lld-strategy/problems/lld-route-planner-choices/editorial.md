## Problem

**Let one planner choose among its routes by a rule that can be replaced.**

```text
Input               Output
9                   added
add ring 40 25 0    added
add river 25 60 2   added
add metro 30 45 1   river
fastest             ring
best                ring
cheapest
best
fewest
best
```

The same three routes are asked three times. River wins on minutes, ring wins on rupees and on changes. Only the choice was changed.

## Understand The Problem

- `Planner` keeps routes and names. It never compares two routes.
- Each choice knows one way to compare, and the rule for ties comes with it.
- `best` is worked out when it is asked, because routes come and go.

> **Note:** This is the strategy pattern with a whole list as its question.

## Coming Up With The Solution

### Example 1: the way to the cricket ground

Lane takes 12 minutes and costs 10, bridge takes 8 and costs 20. The fastest is bridge, the cheapest is lane. Now bridge is closed. The fastest is lane, though nobody touched the choice.

**Why this example?** The closed route shows that the answer must not be remembered.

### Brute force

Keep a word like "cheapest" in `Planner` and write three loops in `best`. For three words it is right. The program's `Within` is an object and not a word, so it cannot come in.

### Optimal

Give each rule a class with `pick`. `Planner` holds the present choice, and `best` makes a new list of the routes and hands it over. The copy is the border between the two: inside the planner the routes are safe, outside the choice may cut and sort as it likes. New rules come from anywhere, and `Planner` is never opened again.

```text
   Planner --------------------> «interface»
   addRoute, closeRoute,    1    RouteChoice
   setChoice, best               pick(routes)
      |                         ^   ^   ^   ^
      | 0..*                    |   |   |   |
      v                   Fastest   |   |   Within
   Route                     Cheapest   |   (the program's)
   name, minutes,             FewestChanges
   rupees, changes
```

## Writing The Solution

Make one `Planner`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r) for a question and the extra space is O(r).

Common mistake: Handing over the planner's own list. With your three choices all is well, because they only look. The first choice that cleans up its list closes routes that are still open.

**Give a stranger's code a copy, and ask it at the moment when you need the answer.**
