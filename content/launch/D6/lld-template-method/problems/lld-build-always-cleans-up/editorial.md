## Problem

**Run four steps in order, skip what a kind wants to skip, and clean up whatever happens.**

```text
Input                 Output
3                     compile test pack clean ok
library               compile pack clean ok
quick                 compile pack clean ok
script fetch,test -
```

The library build adds three steps and the clean-up. The quick build leaves out `test`. The script leaves out `fetch` and `test`.

## Understand The Problem

- `skips` is a question to the kind. The base class decides when it is asked.
- `clean` is not in the list of steps, because it must not be skipped.
- The result is one word, and the first failure decides it.

> **Note:** The kinds say what happens in a step. They never say whether the clean-up happens.

## Coming Up With The Solution

### Example 1: a nightly build of a school's timetable app

`compile` works, `test` throws. The loop stores `failed-test` and stops, so `pack` is not called. `clean` throws too, because a folder is locked. The result stays `failed-test`.

**Why this example?** The reader of the result wants the cause, and a locked folder is not the cause.

### Brute force

Write a run in each kind, with a clean-up before each early return. With four steps there are five ways out, and the day a step is added, one of them has no clean-up.

### Optimal

Put the order in one method of `Build`. The loop asks, calls and catches, and every road leads to the lines after it, where `clean` stands with its own catch. Steps that few kinds need have empty defaults, so `QuickBuild` is a single short method. Since `run` keeps no fields, a second run starts afresh.

```text
     Build «abstract»
     run()                      the fixed order, clean() last
     compile(), pack()          must be written
     fetch(), test(), clean()   hooks that do nothing
     skips(step)                hook that says no
        ^               ^             ^
        |               |             |
     LibraryBuild    ScriptBuild   ChangedBuild
        ^            (the program's)
        |
     QuickBuild   skips(test)
```

## Writing The Solution

Make one `Build`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a run and the extra space is O(1).

Common mistake: Making the plan first, with all the skips asked before the first step. It looks tidy, but a kind that learns something in `compile` has already answered.

**Let the kinds fill in and skip steps, but keep the promise of the clean-up in the base class.**
