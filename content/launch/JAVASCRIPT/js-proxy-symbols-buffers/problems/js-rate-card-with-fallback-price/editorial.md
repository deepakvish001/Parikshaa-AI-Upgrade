## Problem

**How can a view answer for names that no card holds, without touching the cards?**

```text
Input         Output
10 2 5        5
h letter 5    40
b parcel 40   50
get letter    50
get parcel    no
get speed     calls 2
get speed     own parcel=40
has speed
```

`letter` comes from the head office through the prototype. `speed` is on neither card, so both reads give 10 times 5, the fallback runs twice and `own` still shows only `parcel`.

## Understand The Problem

- Missing means that `name in card` is false, not that the value is falsy.
- The fallback is computed at each read and thrown away after it.

> **Note:** `in` and `Reflect.has` look up the whole prototype chain.

## Coming Up With The Solution

### Example 1: a price that is really zero

The head office card has `seal` with value 0. Reading `view.seal` runs the trap. `Reflect.has(card, "seal")` is true, because the lookup follows the prototype. So we return `Reflect.get`, which gives 0. A test such as `value || fallback(name)` would have replaced this free service by a charge.

**Why this example?** the question "is there such a name" and the question "what is its value" are different.

### Brute force

Make a new object with all prices of both cards and add defaults. But the defaults depend on names that arrive later, and a change at the head office does not reach the copy.

### Optimal

Only reading must change, so the proxy has one trap, `get`. If `Reflect.has(target, name)` is true, return `Reflect.get(target, name, receiver)`. Otherwise return `fallback(name)` and store nothing. Writes, deletes and `in` have no trap, so they act on the card as usual, and the head office can change its card at any time.

## Writing The Solution

Read the input, call `withFallback`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: using `Object.hasOwn`; it does not see inherited prices, so every head office price turns into a fallback.

**Ask whether the name exists, never whether its value looks empty.**
