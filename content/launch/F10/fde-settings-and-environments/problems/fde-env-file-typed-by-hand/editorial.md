## Problem

**Turn each text of the environment into a value of its type, or say what is wrong with it.**

```text
Input
1
{"rules": [{"name": "night_mode", "type": "yesno"}, {"name": "refresh_seconds", "type": "whole", "min": 5, "max": 600}, {"name": "language", "type": "choice", "among": ["en", "ta"]}, {"name": "wards", "type": "list"}], "env": {"night_mode": "False", "refresh_seconds": "15 sec", "language": "ta", "wards": "ICU, ward 3"}}

Output
{"troubles": [{"name": "refresh_seconds", "what": "not_whole"}], "values": {"language": "ta", "night_mode": false, "wards": ["ICU", "ward 3"]}}
```

`False` becomes a real `false`, `15 sec` is a trouble, `ta` is allowed, and the wards become a list of two.

## Understand The Problem

- `values` holds only good values; a bad one is never guessed.
- `what` names the kind of mistake, so the message to Ms. Devika writes itself.
- Yes and no words are forgiving about capitals, a choice is strict.

> **Note:** Libraries do this work too; the decisions about odd texts stay yours.

## Coming Up With The Solution

### Example 1: the settings of a blood bank's fridge alarm

The rule for `alarm_minutes` is 1 to 30, and the text is ` 030 `. Without its spaces it is `030`, digits only, so the number is 30, exactly the maximum: a good value. With `030m` it would be `not_whole`, and with `31` `out_of_range`.

**Why this example?** The same setting shows all three ends of a `whole`.

### Brute force

Put each written form in a pattern and match the entire text. It is short and equally fast, and it agrees with the plain letter by letter test.

### Optimal

Go over the rules in order. Skip names that are not there, strip the ends, and branch on the type. Test the writing first and convert afterwards, so that no conversion can surprise you. Put the result in one of the two boxes.

## Writing The Solution

Read the input, call `read_env`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c) per file, c the letters in env and the extra space is O(c).

Common mistake: Treating every unknown word as a no. `ye` then switches the sound off, and nobody hears about it.

**Text from a person is checked first and converted second.**
