## Problem

**Follow a plan night by night and find the first morning on which some running version cannot work with the table.**

```text
Input
2
{"columns": {"zone": true}, "versions": {"4.0": {"reads": ["zone"], "writes": ["zone"]}, "4.1": {"reads": ["zone"], "writes": ["zone", "fare_zone"]}}, "running": ["4.0"], "plan": [{"do": "add", "column": "fare_zone"}, {"do": "start", "version": "4.1"}, {"do": "stop", "version": "4.0"}, {"do": "fill", "column": "fare_zone", "from": "zone"}, {"do": "require", "column": "fare_zone"}]}
{"columns": {"zone": true}, "versions": {"4.0": {"reads": ["zone"], "writes": ["zone"]}, "4.1": {"reads": ["zone"], "writes": ["zone", "fare_zone"]}}, "running": ["4.0"], "plan": [{"do": "add", "column": "fare_zone"}, {"do": "start", "version": "4.1"}, {"do": "stop", "version": "4.0"}, {"do": "drop", "column": "zone"}]}

Output
null
{"column": "zone", "night": 4, "why": "gone"}
```

In case 1 the fill comes after `4.0` has stopped, so the column stays full and may be required. In case 2 the drop comes while `4.1` still reads the column.

## Understand The Problem

- "Required" speaks about every writer, "gaps" about every reader.
- A `start` never ends the older version; only `stop` does.
- A fill lasts only while everybody writes the column.

> **Note:** Such a plan is also a way back: until the old column is dropped, the old version can be started again.

## Coming Up With The Solution

### Example 1: a rename in a hurry

`price` is required, `5.0` knows only `price`, `5.1` only `paise`. Night 1 adds `paise`, night 2 fills it. By the next morning `5.0` has sold tickets without it: gaps. Night 3 starts `5.1`, which does not write `price`: refused, before anyone looks at the gaps.

**Why this example?** One step skipped, "write both", and two reasons come together.

### Brute force

For each night, look back through all earlier steps for each fact. With 40 steps that repeats the same walk 40 times.

### Optimal

Keep `required`, `gaps` and the running versions. Do the step, add the gaps that the running versions leave, then ask in the given order: a used column not there, a required one empty or unwritten, a read one with gaps.

## Writing The Solution

Read the input, call `first_bad_night`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k · c · v) for k steps, c columns and v versions and the extra space is O(c + v).

Common mistake: Treating the fill as a state for ever. It is only a moment, and the old writers undo it the same day.

**Between two steps, both old and new must be able to live with the table.**
