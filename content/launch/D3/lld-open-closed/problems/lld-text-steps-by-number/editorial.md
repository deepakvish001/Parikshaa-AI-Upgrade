## Problem

**Send a text through any steps, sorted by their numbers.**

```text
Input                             Output
6                                 the *** of room
hide 10 pin                       my *** or your pins
keep 20 4                         1
run 6 the pin of room 7 changed   *** and pins and ***
upto 10 5 my pin or your pins
remove 20
run 5 pin and pins and pin
```

`pin` becomes `***`, then four words are kept. With `runUpTo(10, …)` nothing is cut. `removeSteps(20)` takes away one step.

## Understand The Problem

- A step says itself where it belongs. The one who adds it need not know the other steps.
- The number is a place, not a key: many steps may share it.
- The result of one step is the input of the next, so the order changes the answer.

> **Note:** New behaviour joins from outside, and `Pipeline` stays closed. That is the open/closed principle.

## Coming Up With The Solution

### Example 1: a notice with a count

Add `count` with number 2 and then `keep` 1 with number 1. The text `rice and dal` is first cut to `rice` and then counted: `rice 1`. In the order of adding it would be counted first and cut to `rice` alone.

**Why this example?** The numbers, not the order of adding, decide which step is first.

### Brute force

Write every step into `run`, with switches to turn some off. Each new step then changes this method, its place in the middle is easy to get wrong, and steps written by others cannot join.

### Optimal

Keep one list, always sorted by `order()`, with equal numbers in the order of adding. A stable sort does this. `run` and `runUpTo` share one loop that hands the text along, and `removeSteps` filters the list. No method asks what a step does.

```text
          «interface»
             Step <-------------------- Pipeline
         order, apply    0..*, sorted   addStep, removeSteps
          ^        ^                    run, runUpTo
          |        |
   HideWord,      FlipWords,
   KeepFirst      CountWords (the program's)
```

## Writing The Solution

Make one `Pipeline`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s) steps for a run, O(s log s) for adding and the extra space is O(s).

Common mistake: A map from number to step. It looks natural, and the second step with the same number silently throws the first one out.

**Let each step carry its place, and let the pipeline only sort and pass on.**
