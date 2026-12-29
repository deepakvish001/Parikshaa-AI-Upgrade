## Problem

**Build a link in which the builder's server finds exactly the parts, names and values that you meant.**

```text
Input
1
{"base": "https://sales.builder.example/api", "path": ["projects", "GRN-4", "flats"], "params": [["area", "Bandra&Khar"], ["bhk", [2, 3]], ["facing", null], ["max", 9000000]]}

Output
{"link": "https://sales.builder.example/api/projects/GRN-4/flats?area=Bandra%26Khar&bhk=2&bhk=3&max=9000000"}
```

The `&` of the locality is written as `%26`, so the server sees four values and not a broken fifth one.

## Understand The Problem

- A sign like `/`, `?`, `&` or `=` has a job in a link. Inside a value it is only a character, and encoding says so.
- `None` means "not asked", while `0` and `false` are questions.
- `%20` is a space everywhere in a link; `+` is one only in form data.

> **Note:** In daily work you will let a client library do this. You still have to know which style of space it uses and what it does with lists.

## Coming Up With The Solution

### Example 1: two towers and a view

Path `["Lake View"]`, params `tower = ["A/1", "B"]` and `parking = 0`. The pieces are `Lake%20View`, `tower=A%2F1`, `tower=B` and `parking=0`. Joined: `/Lake%20View?tower=A%2F1&tower=B&parking=0`.

**Why this example?** It has a space in the path, a slash in a value, a list and a zero.

### Brute force

Keep your own table of characters that stay and write two hex digits for every other byte. It is right, but it is code that the standard library already has.

### Optimal

Make one small helper that turns any value into a list of texts. Quote every piece with `safe=""` and collect the pairs. Join them at the end, and add `?` only if there is a pair.

## Writing The Solution

Read the input, call `search_link`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Joining first and encoding the whole link afterwards. Then the real `&` signs are encoded, or those inside a name are not.

**Encode the pieces, never the finished link.**
