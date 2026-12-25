## Problem

**How do you fill the tags of a template from a nested object, and leave bad tags alone?**

```text
Input                                            Output
2                                                Slip for RAVI, room 12.
name Ravi                                        Ravi owes
room.no 12
2
Slip for {{ name | upper }}, room {{room.no}}.
{{name}} owes {{fee}}
```

`name` and `room.no` are found, the first one in capitals. `fee` is not a key, so that tag becomes empty.

## Understand The Problem

- Only well formed tags are replaced.
- Only the object's own keys count.

> **Note:** `0` must be printed.

## Coming Up With The Solution

### Example 1: two filters

With `city` set to `agra`, the tag `{{ city | pad:6 | upper }}` gives path `city`, then `agra..`, then `AGRA..`. The tag `{{ town | or:none }}` finds nothing and gives `none`.

**Why this example?** it shows the order of filters and the empty case.

### Brute force

Scan by hand for `{{`, find the next `}}`, and rebuild the line. It is easy to get nested braces wrong.

### Optimal

The regex `\{\{([^{}]*)\}\}` with the `g` flag finds exactly the tags. In the callback split on `|`, trim, and check the path and every filter before doing anything; return the tag itself if a check fails. Walk the path with `hasOwnProperty`, turn a number into a string, then apply the filters.

## Writing The Solution

Read the input, call `render`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(t * L) and the extra space is O(L).

Common mistake: using `value || ""`, which loses `0`, or reading inherited keys such as `constructor`.

**Validate, look up own keys, and replace in one pass.**
