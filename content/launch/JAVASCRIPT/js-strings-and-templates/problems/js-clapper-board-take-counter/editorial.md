## Problem

**Make a tag that numbers the calls of each place in the code and prints the template text as typed.**

```text
Input   Output
3       take 1 | scene 4 shot 2
1|4|2   take 1 | scene 4 shot 2
2|4|2   take 2 | scene 4 shot 3
1|4|3
```

Queries 1 and 3 run place 1, so they get takes 1 and 2. Query 2 runs place 2, a different place with the same words, and it starts again at take 1.

## Understand The Problem

- A place means a template literal written in the source, not its text.
- The count must live between calls, outside the function.
- Backslash sequences appear on the board as characters.

> **Note:** the values are not part of the raw text; they are put in unchanged.

## Coming Up With The Solution

### Example 1: two cameras

Camera A's line runs, then camera B's identical line, then A's again. A's array is new to the map, so it gets 1. B's array is a different object, so it also gets 1. A's array comes back as the same object, is found, and gets 2. Keyed by text, the three would have been 1, 2, 3.

**Why this example?** identity and equal text are not the same thing.

### Brute force

Store pairs of array and count in a list and compare with `===` one by one. A `Map` does the same lookup for you, with the array itself as the key.

### Optimal

JavaScript builds the `strings` array once for each template literal in the code and passes that same object on every call from there. So `takes.get(strings)` finds the count of the place. For the text, walk `strings.raw` and put each value between two parts.

## Writing The Solution

Read the input, call `slate`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(places).

Common mistake: using `strings.join()` as the key, or `strings[i]`, where `\n` has already become a line break.

**A tag can remember its call site, because the site hands it the same array each time.**
