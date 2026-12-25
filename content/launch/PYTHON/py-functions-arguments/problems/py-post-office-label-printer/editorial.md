## Problem

**How do you force some arguments to be named, and accept named arguments you did not list?**

```text
Input                                 Output
3                                     ravi Pune 0
ok ravi 0                             meena Agra 0 gate=4 floor=2
ok meena 3 gate=4 city=Agra floor=2   refused
bad ravi Agra
```

The first call gives only a name, so Pune and 0 apply. The second names a city and two extras. The third passes a city without its name and is refused.

## Understand The Problem

- `city` and `cod` are real parameters with usual values.
- Every other named value is an extra, printed in the order given.

> **Note:** you do not raise the error yourself; Python raises it from the header alone.

## Coming Up With The Solution

### Example 1: one label with one extra

Call `label("om", wing="B", cod=30)`. `om` fills `name`. `cod` matches a parameter, so it becomes 30. `wing` matches none, so it goes into `extras`. `city` was not given and stays Pune. The string is `om Pune 30 wing=B`.

**Why this example?** it shows where each kind of named argument goes.

### Brute force

You could take `*args` and `**kwargs` for everything and check the counts and names by hand, raising `TypeError` yourself. It works, but it is long, and one forgotten check accepts a wrong call without any sign.

### Optimal

In `def label(name, *, city="Pune", cod=0, **extras)` the lone star ends the positional parameters, so a second positional value is a `TypeError`. Named arguments that match `city` or `cod` fill them. All others enter the dict `extras`, which keeps the order of the call. Build a list of words and join them with spaces.

## Writing The Solution

Read the input, call `label`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total words) and the extra space is O(1) extra per call.

Common mistake: writing `*rest` in place of the lone `*`, which quietly swallows the extra value.

**A lone star demands names, and two stars accept new ones.**
