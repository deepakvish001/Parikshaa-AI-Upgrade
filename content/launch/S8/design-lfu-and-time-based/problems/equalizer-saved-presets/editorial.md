## Problem

**Save equalizer presets and tell the level of any slider in any old preset.**

```text
Input   Output
3 6     0
M 1 5   0
S       5
M 1 8   1
S       5
L 0 1   8
L 1 1
```

Preset 0 is saved while slider 1 is at 5. The later move to 8 belongs to preset 1, so the two questions give 5 and 8.

## Understand The Problem

- `savePreset` freezes all `n` sliders, but most of them did not change.
- Preset numbers start at 0 and only saved ones are asked.
- A slider never moved before a save is 0 in it.

> **Note:** With 100000 sliders and tens of thousands of saves, full copies would need billions of numbers.

## Coming Up With The Solution

### Example 1: one slider across three saves

A slider is moved to 4 before preset 0, not touched before preset 1, and moved to 9 before preset 2. Its list is (0, 4), (2, 9). Preset 1 finds (0, 4), so the level is 4.

**Why this example?** Preset 1 has no entry of its own, which shows that a search for the latest earlier entry is needed.

### Brute force

Keep every move in one list and replay it up to the length noted at the asked save. Questions then cost as many steps as there were moves.

### Optimal

Count the saves made so far. A move writes (that count, level) in the slider's own list; a second move before the same save overwrites the last entry. A question binary searches the list for the last entry whose count is at most the preset.

## Writing The Solution

Make one `Equalizer`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:equalizer-saved-presets-run]]

The time complexity is O(n + q log q) and the extra space is O(n + q).

Common mistake: keeping the first of two moves made before one save. The preset must show the level at the moment of saving.

**Store what changed and when, not a copy of everything.**
