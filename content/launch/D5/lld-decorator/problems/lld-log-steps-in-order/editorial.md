## Problem

**Turn a list of steps into a chain of logs that works in the order of the list.**

```text
Input                   Output
6                       shop:door-open
skip debug              -
tag shop                shop:door-shut
build main
write main door-open
write main debug-door
write main door-shut
```

A text meets the skip first, so `debug-door` ends there. The others go on to the tag and then to the screen.

## Understand The Problem

- A step is a recipe. It makes a new log each time, and so each built log has its own numbers.
- A log knows only the next one. It does not know whether that is the screen or another step.
- `Numbered` counts what reaches it: a skip before it leaves no hole, a skip after it does.

> **Note:** Here the text is changed on the way in, so the outermost wrapper acts first. With wrappers that change an answer on the way out it is the innermost.

## Coming Up With The Solution

### Example 1: number and tag in two orders

Text `ok`. With number, then tag, the screen gets `x:1.ok`. For this the screen is wrapped by the tag first and by the number after it. The other way round gives `1.x:ok`.

**Why this example?** Two steps are enough to see that the order of wrapping is the order of the list turned around.

### Brute force

One write method with a branch for each kind of step. It must know every kind, keep numbers for each log and each place, and has no branch for the program's `Twice`.

### Optimal

Four small logs, and a plan that keeps the steps. `build` begins with the screen and goes from the last step to the first. One place knows about the order; the logs do not.

```text
          «interface»
              Log <-----------------------------+
          write(text)                           |
   ^      ^       ^        ^        ^      ^    | next (1)
   |      |       |        |        |      |    |
 Screen Tagged Numbered  Short  Skipping Twice  |
          |       |        |        |      |    |
          +-------+--------+--------+------+----+
 LogPlan ----> steps: each makes one Log around the next
 add(step), build(screen)
 Screen and Twice belong to the program
```

## Writing The Solution

Make one `LogPlan`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s) for a text or a build, s steps and the extra space is O(s) for a log.

Common mistake: Calling `reverse` on the plan's own list. The first build is right and the second one is the wrong way round.

**Wrapped last means asked first.**
