## Problem

**For each field take the first rule that fits the row, and use the default only when that rule has nothing to give.**

```text
Input
3
{"mapping": [{"to": "rate", "choices": [{"when": [{"column": "Basis", "is": ["gm", "gram"]}], "take": "Rate"}, {"when": [{"column": "Rate/pc", "filled": true}], "take": "Rate/pc"}], "default": 450}, {"to": "stone", "choices": [{"take": "Stone"}]}], "row": {"Basis": "GM ", "Rate": "520", "Stone": "ruby"}}
{"mapping": [{"to": "rate", "choices": [{"when": [{"column": "Basis", "is": ["gm", "gram"]}], "take": "Rate"}, {"when": [{"column": "Rate/pc", "filled": true}], "take": "Rate/pc"}], "default": 450}, {"to": "stone", "choices": [{"take": "Stone"}]}], "row": {"Basis": "pc", "Rate/pc": " 1200"}}
{"mapping": [{"to": "rate", "choices": [{"when": [{"column": "Basis", "is": ["gm", "gram"]}], "take": "Rate"}, {"when": [{"column": "Rate/pc", "filled": true}], "take": "Rate/pc"}], "default": 450}, {"to": "stone", "choices": [{"take": "Stone"}]}], "row": {"Basis": "as told", "Stone": " "}}

Output
{"defaulted": [], "record": {"rate": "520", "stone": "ruby"}, "unfilled": []}
{"defaulted": [], "record": {"rate": "1200"}, "unfilled": ["stone"]}
{"defaulted": ["rate"], "record": {"rate": 450}, "unfilled": ["stone"]}
```

The same mapping reads three rows: a charge by gram, a charge by piece, and a row where nothing is written, which gets the agreed 450. `stone` has no default, so it is reported as unfilled.

## Understand The Problem

- The order of the choices is part of the meaning: special ones first, general ones last.
- `defaulted` tells the staff where a number was not written by the workshop.
- A field that nobody can fill is left out and reported, never guessed.

> **Note:** Going on to the next choice when a cell is blank sounds helpful. In data work it silently mixes two units.

## Coming Up With The Solution

### Example 1: a nose pin workshop that sells by the pair

The field `unit` has a choice "if `Sold by` is `pair` and `Metal` is `gold`, then `pair`", and after it a fixed `piece`. The row says `Pair` and `silver`. One condition fails, so the first choice does not hold and `unit` is `piece`.

**Why this example?** One true condition of two is where `any` and `all` part.

### Brute force

Judge every choice of every field first, and then look for the first one marked yes. It gives the same answer, but it also does work for rules that can no longer matter.

### Optimal

Read cells through one helper that turns missing, `null` and spaces into empty text. For a field, find the first choice whose conditions all hold and stop there. If it gives something, store it. If not, ask whether the field has the key `default`.

## Writing The Solution

Read the input, call `map_row`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(fields · choices · conditions) per case and the extra space is O(1) besides the answer.

Common mistake: Writing `if field.get("default")`. A making charge of 0 is then reported as unfilled, and somebody calls the workshop about a price that was agreed.

**First rule that holds, its own source, then its default; and zero is an answer.**
