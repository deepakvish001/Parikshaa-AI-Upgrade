## Problem

**How many pieces of each prop code were issued but not returned?**

```text
Input        Output
1            ART-0003:1 CAM-0012:1
3 1
|CAM-0012|
|ART-0003|
|CAM-0012|
|CAM-0012|
```

`CAM-0012` is issued twice and returned once, so one piece is out. `ART-0003` is issued once and never returned. `ART` sorts before `CAM`.

## Understand The Problem

- Different typing can stand for one code, so matching raw text is useless.
- The registers hold pieces, so counts matter, not just presence.

> **Note:** extra returns never make a negative line.

## Coming Up With The Solution

### Example 1: two spellings, two pieces

Issued `pr-8` and ` PR - 008`; returned `Pr-0008`. Split at `-` and strip each half, giving (`pr`, `8`), (`PR`, `008`) and (`Pr`, `0008`). Capital letters and `zfill(4)` turn all three into `PR-0008`. Two issued minus one returned leaves 1.

**Why this example?** not one of the three lines matched as typed.

### Brute force

Clean each line with plain Python and keep a dictionary that adds one on issue and takes one away on return. It is just as fast here; the lesson is doing the same cleaning on whole columns.

### Optimal

Write one helper and use it for both registers, so they cannot drift apart. It splits with `expand=True`, strips both halves, upper-cases the department and pads the number with `zfill(4)`. Count each register with `value_counts`, subtract with `sub(..., fill_value=0)`, keep positive values and `sort_index`.

## Writing The Solution

Read the input, call `still_out`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + m) log(n + m)) and the extra space is O(n + m).

Common mistake: calling `zfill` on the whole code, or stripping only the ends and leaving spaces next to the hyphen.

**Make both sides look the same before you compare them.**
