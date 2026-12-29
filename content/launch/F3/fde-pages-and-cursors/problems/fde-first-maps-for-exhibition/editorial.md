## Problem

**Collect the first `need` titles although the archive may send fewer than you ask for.**

```text
Input
2
{"need": 2, "archive": ["River 1804", "Salt road", "Fort 1790"], "gives": [50]}
{"need": 5, "archive": ["River 1804", "Salt road", "Fort 1790"], "gives": [50]}

Output
{"asked": [[0, 2]], "maps": ["River 1804", "Salt road"]}
{"asked": [[0, 5]], "maps": ["River 1804", "Salt road", "Fort 1790"]}
```

In case 1 one call brings the two maps. In case 2 the archive has only three maps and says so with `more`.

## Understand The Problem

- A short answer is not the end; `more` with the value `false` is.
- `skip` counts maps you hold, not maps you asked for.
- With enough maps in hand you stop, whatever `more` says.

> **Note:** Many real servers have a silent top, such as 100 rows an answer, that stands only in small print.

## Coming Up With The Solution

### Example 1: 7 maps needed, answers of 4, 2 and 5

Ask `[0, 7]`, 4 come. Ask `[4, 3]`, 2 come. Ask `[6, 1]`, 1 comes. That makes 7.

**Why this example?** Both numbers change after every answer, and both follow from the list alone.

### Brute force

On paper, cut the archive's list at `need` and see how the answers divide it. The client cannot do that: it learns how much came only from the answer.

### Optimal

Loop while something is missing and the archive has more. Ask for the missing number, leaving out as many maps as you hold. Add what came and note `more`. Nothing else has to be remembered, so nothing can go out of step.

## Writing The Solution

Read the input, call `first_maps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(need) per case and the extra space is O(need).

Common mistake: Adding `take` to `skip`. After an answer of 40 instead of 100, 60 maps are never seen, and no error tells you.

**Go on from what came, and stop when the server says so.**
