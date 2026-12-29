## Problem

**Lay one night's update over our record of a buyer without losing or inventing anything.**

```text
Input
1
{"ours": {"name": "Asha", "phone": "98200", "email": "asha@x.example", "city": "Pune"}, "update": {"phone": "", "email": null, "city": "Nashik"}}

Output
{"ask": ["phone"], "changed": ["city", "email"], "record": {"city": "Nashik", "name": "Asha", "phone": "98200"}}
```

Three fields were sent. The blank phone goes to `ask`, the null email is removed, and the city gets a new value.

## Understand The Problem

- A key that is missing from `update` is the most common case, and it means "no news".
- `null` is an instruction, not an accident.
- A blank text is doubtful, so the agreement gives it to a person.

> **Note:** Write this table into the agreement with the customer. Which kind of nothing means what differs from system to system.

## Coming Up With The Solution

### Example 1: Ravi's record

Ours has phone `98100` and budget 500. The update has budget `0`, city `""` and agent `null`. Budget becomes 0 and is a change. We have no city and no agent, so there is nothing to ask and nothing to remove.

**Why this example?** It mixes a real zero with two kinds of nothing about fields that we never had.

### Brute force

For every name on either side work out the value before and after, and compare them. The result is right, but unchanged fields are visited for nothing.

### Optimal

Copy our record and loop over the update alone. First test `is None`, then "a text that is blank after `strip()`", and take everything else as a value. Note a change only when the old value is missing or different.

## Writing The Solution

Read the input, call `apply_update`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(o + u) and the extra space is O(o).

Common mistake: Writing `if not value`. It throws `None`, `""`, `0`, `False` and `[]` into one bag, and the buyer whose budget is 0 keeps the old one.

**Ask which nothing it is before you act on it.**
