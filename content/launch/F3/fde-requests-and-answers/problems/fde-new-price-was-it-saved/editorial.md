## Problem

**After each Save, show the record that is really stored in the builder's system.**

```text
Input
1
{"flat": {"unit": "A-704", "price": 720000000}, "saves": [{"change": {"price": 690000000}, "status": 204, "body": ""}, {"change": {"floor": 7}, "status": 200, "body": "{\"unit\": \"A-704\", \"price\": 690000000, \"floor\": 7}"}]}

Output
{"screens": [{"price": 690000000, "unit": "A-704"}, {"floor": 7, "price": 690000000, "unit": "A-704"}]}
```

The 204 confirms the price without repeating it, so we write 690000000 ourselves. The 200 then brings the full record with the floor.

## Understand The Problem

- `change` holds only edited fields, never the whole record.
- `204` promises that there is no body, so nothing may be parsed.
- With `200` the builder's record is the truth, even where it differs from what was sent.

> **Note:** A real screen would also say why a change was refused. The text for that is often in the body of the 4xx answer.

## Coming Up With The Solution

### Example 1: a parking space added in the evening

The flat is C-1 with price 100. Change parking to 1, and a 500 comes with no body: the screen stays. Send it again, and a 204 comes: now it shows price 100 and parking 1.

**Why this example?** Both answers have an empty body, and only the status tells them apart.

### Brute force

Build the new record field by field, looking in the change first and on the screen second. It gives the same record with more lines.

### Optimal

Let the status choose. For 200 return the parsed body alone. For 204 return a new dict made of `flat` with `change` laid over it. Otherwise return `flat`. Only the first branch opens the body.

## Writing The Solution

Read the input, call `after_save`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(f) per save and the extra space is O(f).

Common mistake: Writing "if there is a body, use it, else keep the old record". A 204 then looks like a failure, and the staff press Save twice.

**Silence after 204 is a yes; silence after 500 is not.**
