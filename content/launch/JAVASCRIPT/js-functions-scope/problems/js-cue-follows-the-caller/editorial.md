## Problem

**How can a function made by an actor keep pointing at that actor, whoever runs it?**

```text
Input                   Output
ravi meena              ravi 1+2: action roll camera
3                       ravi 1+0: action
make A 1 action
run 1 B 2 roll camera
run 1 N 0
```

Function 1 was made on A, so both runs print ravi. The first run adds two new words, the second adds none, and nothing is carried over.

## Understand The Problem

- The maker of the cue decides the name; the runner does not.
- The name is read at the time of the run, because it can change.

> **Note:** a plain call of a method in strict mode has `this` equal to `undefined`.

## Coming Up With The Solution

### Example 1: a cue handed to the other actor

Let B be called anu. `B.cue("lights")` runs with `this` equal to B and returns an arrow. A runs that arrow with `"on"`. The arrow ignores A: it looks at the `this` around it, which is still B, so it prints `anu 1+1: lights on`. Rename B to devi and run again: the line starts with `devi`.

**Why this example?** the same function shows both rules, who is meant and when the name is read.

### Brute force

Write `const self = this` and `const words = first` in the method and return an ordinary function that uses them. It is correct and costs the same; the arrow simply does this without the extra variable.

### Optimal

`cue` must be a normal function, so that `this` is the actor before the dot. Inside, return an arrow: it has no `this` of its own and uses the method's. Collect both lists with rest parameters and spread them into a new array for every run, so the saved words never change. One run costs the number of words.

## Writing The Solution

Read the input, call `cue`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * w) and the extra space is O(q * w).

Common mistake: returning a normal function, which takes `this` from whoever calls it, or copying the name while making the cue.

**A normal function asks who called; an arrow remembers where it was written.**
