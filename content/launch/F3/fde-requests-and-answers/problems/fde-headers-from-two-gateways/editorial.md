## Problem

**Turn the header lines of an answer into one dict with one clear entry per header.**

```text
Input
1
{"headers": [["X-Request-Id", " pune-71 "], ["Content-Type", "application/json"], ["Vary", "Accept"], ["Vary", "Origin"]]}

Output
{"content-type": "application/json", "vary": "Accept, Origin", "x-request-id": "pune-71"}
```

The request number loses its spaces, and the two `Vary` lines become `Accept, Origin` under one key.

## Understand The Problem

- The case of a header's name means nothing, but the case of its value does.
- A repeated line is not a mistake: it is another way to write a list.
- `set-cookie` is the exception, because a cookie's date has a comma in it.

> **Note:** Good HTTP libraries do this for you. You need it yourself when headers come from a log, a saved test or a gateway's own tool.

## Coming Up With The Solution

### Example 1: a login answer from Surat

The lines are `via: 1.1 surat`, `Set-Cookie: desk=a1`, `Via: 1.1 hq`. The groups are `via` with two values and `set-cookie` with one. The result is `via` as `1.1 surat, 1.1 hq` and `set-cookie` as a list with `desk=a1`.

**Why this example?** It has a repeat in another case and a single cookie that must still be a list.

### Brute force

For every line look through all lines again for the same name. With 60 headers that is quick enough, but the rule is hidden inside two loops.

### Optimal

Make one pass and append each trimmed value to the group of its small name. In a second step choose the form by name: a list for cookies, the first value for the three single headers, a joined text for the rest.

## Writing The Solution

Read the input, call `tidy_headers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(h) and the extra space is O(h).

Common mistake: Making names small only at the end. Two spellings are then two groups, and the later one overwrites the other.

**Make the name small before you use it as a key.**
