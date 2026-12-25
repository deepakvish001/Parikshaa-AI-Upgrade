## Problem

**Build a template tag that escapes the inserted values and leaves the written template alone.**

```text
Input              Output
2                  <h1>Ravi &amp; Sons &lt;3</h1>
1|Ravi & Sons <3   <b>open & free</b>
5
```

In the first query only `Ravi & Sons <3` comes from a user, so its `&` and `<` turn into entities while `<h1>` stays. In the fifth template there is no value at all, so nothing changes.

## Understand The Problem

- The literal parts are trusted; the values are not.
- A value can be a string, a number (0 included) or an array of strings.
- Each special character is escaped exactly once.

> **Note:** the tag decides what comes out; it need not concatenate the parts as they are.

## Coming Up With The Solution

### Example 1: an already escaped value

A stall types `<&lt;`. Going through it once, `<` becomes `&lt;`, then `&` becomes `&amp;`, and `l`, `t`, `;` stay. The result is `&lt;&amp;lt;`, which a browser shows exactly as typed. A second round of replacing `&` would damage the first entity.

**Why this example?** it shows why each character must be looked at only once.

### Brute force

For each value, loop over its characters and append either the character or its entity to a result string. It is correct, only longer.

### Optimal

The tag gets `strings` and `...values`. Start with `strings[0]`; for every value append its escaped text and then `strings[i + 1]`. Escape with one `replace` over the class `[&<>"']` and a lookup table, so the text just inserted is not scanned again. For an array, `map` the escape over the items and `join(", ")`.

## Writing The Solution

Read the input, call `safe`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(total length).

Common mistake: replacing `&` last, or writing `value || ""`, which loses the price 0.

**In a tag, the template parts are code and the values are data.**
