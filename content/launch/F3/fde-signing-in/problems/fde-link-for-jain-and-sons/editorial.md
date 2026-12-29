## Problem

**Write a query in the one form that the service signs.**

```text
Input                                                Output
2                                                    "client=Jain%20%26%20Sons&page=10&page=2"
"client=Jain%20%26%20Sons&page=2&page=10&sig=9f3a"   "client=N%C4%81gpur&note=&to=2026-04-30"
"to=2026-04-30&client=N%c4%81gpur&note"
```

In case 1 the client's name is written right already. Both pages stay, sorted as texts, and `sig` goes. In case 2 the fields change places.

## Understand The Problem

- The input may be written in any allowed way, by any library.
- The output differs from the service's by not one letter, or the link is refused.
- `sig` is compared after reading, so `%73ig` is `sig` too.

> **Note:** Most clients have names of plain letters. That is why such a fault is found in the third week, by "Jain & Sons".

## Coming Up With The Solution

### Example 1: `tax-year=26&tax=a/b`

The pairs are (`tax-year`, `26`) and (`tax`, `a%2Fb`). As names, `tax` comes before `tax-year`. The result is `tax=a%2Fb&tax-year=26`.

**Why this example?** As finished texts `tax-year=26` would come first, because `-` has a smaller code than `=`.

### Brute force

Go through the bytes by hand with a list of the allowed letters, and insert each field at its place. Every rule can be seen, but many fields need many comparisons.

### Optimal

Use the library in both directions: read with `unquote_plus`, write with `quote` and an empty `safe`. Keep pairs, sort them, join at the end.

## Writing The Solution

Read the input, call `canonical_query`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + f log f) per case and the extra space is O(n).

Common mistake: Trusting what the library leaves alone. Python's `quote` keeps `/`, others keep `*` or make `+` of a space. The manual decides, not the library.

**Read first, then write anew, then sort, and join last.**
