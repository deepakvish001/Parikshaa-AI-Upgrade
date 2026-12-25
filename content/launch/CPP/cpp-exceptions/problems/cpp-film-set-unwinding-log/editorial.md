## Problem

**Which classes print the right setting-up and striking log, however a take fails?**

```text
Input             Output
2                 take 1
lamp cam coat 0   set lamp
fan lens cape 5   set cam
                  set coat
                  ready
                  action
                  cut
                  wrap
                  strike coat
                  strike cam
                  strike lamp
                  take 2
                  set fan
                  set lens
                  set cape
                  ready
                  action
                  wrap
                  strike cape
                  strike lens
                  strike fan
                  stop rain
```

Take 1 sets three things, shoots, wraps and strikes them backwards. Take 2 does the same up to `action`; the rain then leaves the block, the set is destroyed on the way, and only after that the `catch` prints `stop rain`.

## Understand The Problem

- A broken gear never prints `set`, so it never prints `strike`.
- `wrap` belongs to a `FilmSet` whose constructor finished.

> **Note:** a failed check happens inside the constructor, so there is no `wrap`.

## Coming Up With The Solution

### Example 1: a broken costume

Take `drum`, `boom`, `robe` with `fail = 3`. The first member prints `set drum`, the second `set boom`. The third prints `robe broke` and throws. The two finished members are destroyed, newest first: `strike boom`, `strike drum`. `~FilmSet` does not run. The handler prints `stop robe`.

**Why this example?** it shows that C++ cleans up a half built object by itself.

### Brute force

Write a branch for each value of `fail` and print all strike lines by hand. It works for three things, but every new piece of gear adds a branch, and one forgotten line leaves gear on the floor.

### Optimal

Make the three `Gear` objects members, declared in setting-up order. The language builds them in that order and destroys them in reverse. If anything throws during construction, exactly the finished members are destroyed. Print `wrap` in `~FilmSet`, which runs before the members are destroyed. `Gear` cannot be copied, so no line is printed twice.

## Writing The Solution

Make one `FilmSet`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(t) and the extra space is O(1).

Common mistake: keeping raw pointers to `Gear` and deleting them in `~FilmSet`, which never runs when the constructor throws.

**Give every resource to a member object, and a throwing constructor cleans up for you.**
