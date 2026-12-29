## Problem

**Cut an address line into its boxes and say whether the typed city and the PIN tell the same story.**

```text
Input
1
{"book": {"302": {"city": "Jaipur", "state": "Rajasthan"}, "324": {"city": "Kota", "state": "Rajasthan"}}, "lines": ["12, M.G. Road, Jaipur - 302 001, Rajasthan", "Shop 4,Nr. Bus Stand,  KOTA, PIN: 324005"]}

Output
{"agrees": true, "city": "Jaipur", "pin": "302001", "state": "Rajasthan", "street": "12, M.G. Road"}
{"agrees": true, "city": "Kota", "pin": "324005", "state": "Rajasthan", "street": "Shop 4, Nr. Bus Stand"}
```

The PIN gives Jaipur and Kota from the book, both names were typed as whole parts, and what is left is the street.

## Understand The Problem

- The PIN is the surest part, so everything starts from it.
- The book tells which city to look for. You never guess a city from its place in the line.
- `agrees` is the alarm: `False` means that a person must look.

> **Note:** Do not repair a clash yourself. The wrong digit and the wrong city look equally likely from your desk; the patient knows.

## Coming Up With The Solution

### Example 1: `Meter 411302, Pune Nagar, Kota 324 007`

Two groups have six digits, and the last is the PIN `324007`. The parts are `Meter 411302`, `Pune Nagar` and `Kota`. The book says Kota for `324`, that part goes, and `agrees` is `True`.

**Why this example?** It holds an earlier number with the shape of a PIN and a street with a city's name.

### Brute force

Walk back from the end of the line, letter by letter, and test every place for six lone digits. It is long, but no pattern can hide a mistake in it.

### Optimal

One pattern with "no digit before" and "no digit after" finds the groups; keep the last. Put a comma there, clean the parts, and take away the last whole part that equals the city, then the state.

## Writing The Solution

Read the input, call `split_address`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c) per line, c letters and the extra space is O(c).

Common mistake: Removing the city's name with `replace`. The patient in Jaipur Road then lives in "Road".

**Start from the part with a fixed shape, and use the other parts to check it.**
