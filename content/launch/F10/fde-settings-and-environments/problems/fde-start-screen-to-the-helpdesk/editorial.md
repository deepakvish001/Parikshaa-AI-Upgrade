## Problem

**Write each line again so that no secret value can be read in it.**

```text
Input
1
{"settings": {"db_host": "10.6.0.4", "db_password": "mango-tree", "title": "Karaikudi"}, "lines": ["db_host=10.6.0.4", "db_password=mango-tree", "title=Karaikudi", "no answer from ward:mango-tree@10.6.0.4"]}

Output
["db_host=10.6.0.4", "db_password=***", "title=Karaikudi", "no answer from ward:***@10.6.0.4"]
```

`mango-tree` disappears from the settings line and from the error line. The host and the title are not secret and stay.

## Understand The Problem

- The name decides what is secret, and only by its ending.
- A secret has two forms, because a web address may not hold every letter.
- One run gives one `***`, so the picture does not tell the length.

> **Note:** This is the last net. The better habit is not to print secrets at all.

## Coming Up With The Solution

### Example 1: a pharmacy's two passwords

The secrets are `rain` and `inbox`, and somebody typed `use rainbox now`. `rain` covers letters 1 to 4 of the middle word, `inbox` letters 3 to 7. Together that is the whole word: `use *** now`. With `replace` for `rain` first, `box` would stay.

**Why this example?** Two places share two letters, and no order of replacing gets it right.

### Brute force

At each position compare every form, collect stretches and join those that touch. The result is the same; it compares much more often.

### Optimal

Collect the forms of all secrets that are not empty. For each line set the marks with `find`, moving on by one letter so that overlaps are found. Then write the line once, with a mask at the start of each marked run.

## Writing The Solution

Read the input, call `hide_secrets`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c * s) per start in ordinary lines, c the letters and s the forms and the extra space is O(c).

Common mistake: Replacing one secret after the other. After `mango` is gone, `mango-tree` is not found any more, and `-tree` stays on the screen.

**Search in the line as it came, change it at the end.**
