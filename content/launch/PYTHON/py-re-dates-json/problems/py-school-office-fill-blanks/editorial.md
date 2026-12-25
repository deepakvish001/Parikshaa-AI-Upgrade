## Problem

**How do you fill every blank of a template in one pass, with defaults?**

```text
Input                       Output
2 2                         [Dear Meena, class 7B.]
name=Meena                  [Bus none, fee {fee}]
cls=7B                      missing=1
Dear {name}, class {cls}.
Bus {bus:none}, fee {fee}
```

`name` and `cls` are known, so they are replaced. `bus` takes its default `none`. `fee` has no value and no default, so it stays and `missing` is 1.

## Understand The Problem

- A known value always wins over a default, even an empty one.
- Text written by a replacement is never filled again.

> **Note:** braces that do not form a blank are simply copied.

## Coming Up With The Solution

### Example 1: three rules in one line

Let the only value be `who` = `Asha`. Take `{who} of {town:Agra} pays {sum}`. The first match has name `who`, which is known, so `Asha` goes in. The second has name `town` and default `Agra`, so `Agra` goes in. The third has name `sum` and no default, so the match itself is returned and counted. The line becomes `Asha of Agra pays {sum}`.

**Why this example?** each of the three rules is used once.

### Brute force

Read the line character by character and parse a blank by hand at each `{`. It works but needs careful index checks.

### Optimal

The pattern `\{([a-z]+)(?::([^{}]*))?\}` captures the name and, if there is a colon, the default. `re.sub` calls your function for every match and writes what it returns. A missing optional group is `None`, while an empty default is `""`, so compare with `None`. Count the blanks you hand back unchanged.

## Writing The Solution

Read the input, call `fill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(length).

Common mistake: looping over the dictionary with `replace`, which fills blanks that arrived inside a value and cannot see defaults.

**When the replacement needs a decision, give `re.sub` a function.**
