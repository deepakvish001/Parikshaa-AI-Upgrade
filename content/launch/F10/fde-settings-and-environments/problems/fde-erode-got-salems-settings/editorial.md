## Problem

**Lay a hospital's own settings over the common ones without changing the common ones.**

```text
Input
1
{"common": {"title": "Ward", "closes": 21}, "hospitals": [{"name": "Salem", "own": {"title": "Salem", "closes": 18}}, {"name": "Erode", "own": {"sound": false}}]}

Output
{"common": {"closes": 21, "title": "Ward"}, "hospitals": {"Erode": {"closes": 21, "sound": false, "title": "Ward"}, "Salem": {"closes": 18, "title": "Salem"}}}
```

Salem gets its title and its hour. Erode's file names neither, so it gets `Ward` and 21.

## Understand The Problem

- The function is called several times with the same `common` object.
- Results are printed at the end, so a late change also spoils an early result.
- `common` is printed too: it must read as at the start.

> **Note:** A deep copy of `common` at the start of each call is also a right repair; it copies more than it needs.

## Coming Up With The Solution

### Example 1: two hospitals and one section

Common is `{"lab": {"port": 1}}`. Theni sets the port to 2. The old code opens the shared section and writes 2 into it. Tenkasi sets nothing and gets 2. With a new dict for the section, Theni's result holds the 2 and the shared one keeps its 1.

**Why this example?** One section is enough to show that a copy of the outer dict does not help.

### Brute force

Write both files as lists of paths with values, let the hospital's paths replace the common ones, and build a fresh tree. Nothing is shared, so nothing leaks; it takes more code and more steps.

### Optimal

Start with `dict(common)`. Drop names whose value is `None`. For a section, call the function on the two sections and store the new dict it returns. All else is written into the new dict.

## Writing The Solution

Read the input, call `settings_for`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(h * s) per case, h hospitals and s settings and the extra space is O(h * s).

Common mistake: Writing `full = dict(common)` and then changing `full["lab"]["port"]`. The outer dict is new, the section in it is the old one.

**"Alone it works, after another it does not" nearly always means that something is shared.**
