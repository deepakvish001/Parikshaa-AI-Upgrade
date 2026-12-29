## Problem

**Say in one small record what really arrived instead of "not valid JSON".**

```text
Input
4
{"body": "{\"flats\": [{\"unit\": \"A-704\", \"price\": 690000000}]}", "length": 50}
{"body": "<html><head><TITLE>Please\n sign in</TITLE></head></html>", "length": null}
{"body": "[{\"unit\": \"A-7", "length": 9120}
{"body": " \n", "length": 2}

Output
{"data": {"flats": [{"price": 690000000, "unit": "A-704"}]}, "kind": "data"}
{"kind": "page", "title": "Please sign in"}
{"got": 14, "kind": "cut", "of": 9120}
{"kind": "empty"}
```

The four answers need four different people: nobody, the one who renews the login, the one who runs the network, and the one who fills the list.

## Understand The Problem

- `length` counts bytes, and a Hindi sign has three of them in UTF-8.
- The mark `\ufeff` is invisible in most editors, but `json.loads` refuses it.
- Valid JSON is not yet a price list: `null` and `42` are valid too.

> **Note:** Keep the first characters only. A whole broken answer in a ticket can carry buyers' data with it.

## Coming Up With The Solution

### Example 1: a list from the old gateway

The body is the mark, then `"[7]"` with its quotes, 8 bytes in all, and `length` is 8. Nothing is cut. Without the mark it does not begin with `<`. The first opening gives the text `[7]`, the second gives a list: `data`.

**Why this example?** Three of the traps meet in one short body, and none of them is an error.

### Brute force

Use patterns for the title and count bytes sign by sign. It gives the same answers and is a good check, but there is more in it to get wrong.

### Optimal

Write the rules as early returns, in the given order. Encode once to count bytes. Clean once. Then try to open the JSON in at most two rounds, and leave the loop as soon as the value is neither an object, a list, nor a text.

## Writing The Solution

Read the input, call `open_answer`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Checking `len(body)` against the announced length. With English names it works for months; the first Hindi project name makes a full list look cut.

**Do not say that it failed; say what came.**
