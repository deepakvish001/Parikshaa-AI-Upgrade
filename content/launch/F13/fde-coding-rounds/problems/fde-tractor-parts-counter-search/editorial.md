## Problem

**Turn a typed line into filters and search words, and list the matching parts in a useful order.**

```text
Input
1
{"parts": [{"code": "K210", "name": "Oil filter", "note": "spin-on", "fits": ["575", "475"], "price": 32000}, {"code": "K215", "name": "Oil filter long", "note": "used, tested", "fits": ["575"], "price": 15000}, {"code": "A118", "name": "Filter cover", "note": "for oil side", "fits": ["575"], "price": 9000}, {"code": "K300", "name": "Oil filter", "note": "heavy", "fits": ["5750"], "price": 41000}], "limit": 10, "queries": ["oil fil fits:575 -used", "OIL FILTER"]}

Output
[{"codes": ["K210", "A118"], "found": 2}, {"codes": ["K215", "K210", "K300", "A118"], "found": 4}]
```

In sample 1 the farmer gets `K210` first, 5 points, and the cover `A118` with 3. The used filter and the one for another model never appear.

## Understand The Problem

- Search words may be cut short; banned words and models must be whole.
- The price is in paise, `max:` in rupees.
- `found` tells Harpreet how many there are, even if she sees only `limit` of them.

> **Note:** Ask what the shop types on a normal day before you design such a line. Twenty real queries decide more than a discussion about ranking.

## Coming Up With The Solution

### Example 1: `us` as a search word and `-us` as a ban

The parts are "USHA pump" and "Used shoe". The query `us` finds both, since both have a word that begins with it. The query `-us` removes neither: no word is exactly `us`. A half word that finds too much is easily corrected, a half word that hides parts is never noticed.

**Why this example?** The same two letters work in two ways, and there is a reason for it.

### Brute force

For each piece of the query go once through all parts, throw out or add points, and sort three times at the end. With a few thousand parts it works, but the rules lie scattered over many loops.

### Optimal

Read the line once into words, bans, models and the lowest maximum. Judge each part completely: price, models, bans, then points for each word, where one zero means no match. Sort by the triple of minus points, price and code, count, and cut.

## Writing The Solution

Read the input, call `search`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(p · q · w + m log m) for p parts, q search words, w words in a part and m matches and the extra space is O(p + w).

Common mistake: Using `in` on the text of the name. `oil` is in `coil`, and the farmer gets an ignition part.

**First understand the line, then judge each part once, and cut the list last of all.**
