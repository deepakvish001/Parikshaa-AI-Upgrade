## Problem

**How do you total each house without losing the orders that have no house?**

```text
Input       Output
1           3
5           Ashoka 1 20
Tagore 30   Tagore 2 40
- 50        NaN 2 55
Ashoka 20
Tagore 10
- 5
```

`Tagore` has two orders worth 40 and `Ashoka` one worth 20. The blank orders of 50 and 5 rupees make the last row, so all rows together give the full 115.

## Understand The Problem

- A blank house is a real order with real money.
- All blank orders form one group, not one group each.

> **Note:** the missing house must stay missing; do not write a word into it.

## Coming Up With The Solution

### Example 1: a guest among two houses

Take Raman 10, blank 7 and Ashoka 3. With the default, only Ashoka 3 and Raman 10 remain and 7 rupees are gone. With `dropna=False` a third row holds the 7 and stands after Raman.

**Why this example?** it shows the money lost by the default setting.

### Brute force

Keep a dictionary for the named houses and two separate counters for blank orders; print the names in order and the counters last. Correct, but the special case has to be coded and remembered by hand.

### Optimal

By default `groupby` leaves out every row whose key is missing, without any warning. Passing `dropna=False` keeps those rows as one group. In the sorted result this group comes after all real keys, which is exactly the order asked. `size` then counts the orders of every group and `sum` adds the rupees.

## Writing The Solution

Read the input, call `house_bill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: filling blanks with a word such as `NaN`; the word is sorted like any other name and lands between Kalam and Raman.

**Check the total of your groups against the total of the data.**
