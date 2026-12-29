## Problem

**Turn one record of the builder into our listing by an agreed table, or name everything that stops it.**

```text
Input
2
{"prj": "GRN", "unit_no": "T2-1104", "config": "3 BHK", "area": 1240, "area_unit": "SQFT", "price_lakh": "72.5", "stat": "AV", "possession": "03/2027"}
{"prj": "GRN", "unit_no": "T2-1105", "config": "shop", "area": 1240, "area_unit": "SQFT", "price_lakh": "80", "stat": "SD", "possession": "RTM"}

Output
{"listing": {"area_sqft": 1240, "bedrooms": 3, "price_paise": 725000000, "ready_from": "2027-03", "ref": "GRN/T2-1104", "status": "available"}}
{"problems": ["config"]}
```

The first flat fits all rules. The second is a shop, which our listing has no place for, so it is refused with the field's name.

## Understand The Problem

- `area` and `area_unit` are two fields and can be two problems.
- A price of `None` has a meaning, "on request"; a missing price has none.
- `SD` and `RG` are different for the builder and the same for a buyer.

> **Note:** Keep the table where the builder's team can read it. New codes come, and somebody has to say what they mean.

## Coming Up With The Solution

### Example 1: a flat in metres

`area` 125 and `SQM`: 125 times 10764 is 1345500, plus 500 is 1346000, cut by 1000 gives 1346. The true value is 1345.5, a half, and it went up. Price `"1.15"`: the digits `115` times 100000 are 11500000 paise.

**Why this example?** The area is a half, where plain cutting goes one too low, and the price never becomes a float.

### Brute force

Write one small checker for every field and use decimals for the numbers. It is longer, but it is a good second opinion on the patterns.

### Optimal

Take the eight fields one after another. Describe text fields with a full pattern, so that nothing extra slips in. Keep money and area in whole numbers. Collect names in one list and build the answer at the end: problems if there are any, else the listing.

## Writing The Solution

Read the input, call `to_listing`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: `int(float("64.07") * 10000000)` gives 640699999. One paisa is little, but the two systems never agree again, and nobody knows why.

**A mapping is an agreement: what is not in it is a question, not a guess.**
