## Problem

**Find the quote with the lowest exact cost per kilogram, whatever units it came in.**

```text
Input
1
{"quotes": [{"supplier": "Asha Traders", "pack": "500 g", "price": "₹62.50"}, {"supplier": "City Pharma", "pack": "1.5Kgs", "price": "Rs 190"}, {"supplier": "Nila Supplies", "pack": "250gm", "price": "3100 paise"}]}

Output
{"paise_per_kg": 12400, "supplier": "Nila Supplies"}
```

In whole units the quotes are 6250 paise for 500 g, 19000 for 1500 g and 3100 for 250 g, and the last is the cheapest.

## Understand The Problem

- The smallest units, grams and paise, make every number whole.
- `12.5` rupees is 1250 paise: fill the digits after the dot with zeros on the right.
- Rounding is for showing, never for choosing.

> **Note:** Send the cleaned table back to the buyer with the units you understood. A supplier who meant a box of ten will show up there.

## Coming Up With The Solution

### Example 1: `0.3 kg` for `Rs 4.2` against `200 g` for `285 paise`

The first is 300 g and 420 paise, the second 200 g and 285 paise. Crosswise, `420 * 200` is 84000 and `285 * 300` is 85500. The first is cheaper: 1400 paise per kilogram.

**Why this example?** Both have a trap in the digits after the dot, and the costs are near each other.

### Brute force

Turn the text into exact fractions, sort all costs and take the first. It is right and slower, but q is small.

### Optimal

One helper moves the dot by adding zeros to the text, so no float appears. Then a single walk keeps the best pair of paise and grams and compares crosswise with a strict `<`, which keeps the earlier quote in a tie.

## Writing The Solution

Read the input, call `best_quote`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) per purchase and the extra space is O(1).

Common mistake: Testing whether the unit ends with `g`. Every `kg` does, so a kilogram becomes a gram.

**Change units first, in whole numbers, and only then compare.**
