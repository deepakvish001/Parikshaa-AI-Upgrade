## Problem

**Let one format object make the text of every price label.**

```text
Input          Output
4              Rs 25.05
shelf 2505     Rs 50.00
pack 1250 4    Rs 3.33
each 1000 3    Rs 18.00
sale 2000 10
```

2505 paise is `Rs 25.05`. Four pieces at 1250 make 5000, one third of 1000 is nearest to 333, and 10 % off 2000 leaves 1800.

## Understand The Problem

- `Labels` knows the shop's sums. The format knows rounding and writing.
- `text(paise, parts)` takes a fraction, so nothing is lost on the way.
- Whoever has `text` can be the format, also the program's `WholeRupees`.

> **Note:** Rounding is knowledge too. Four roundings are four answers to one question.

## Coming Up With The Solution

### Example 1: two pencils for 75 paise

`each(75, 2)` passes on 75 and 2. `RupeeFormat` finds 37.5, rounds up to 38 and writes `Rs 0.38`. `WholeRupees` gets the same two numbers and writes `1/-`.

**Why this example?** One label, two formats, and `Labels` did the same thing both times.

### Brute force

Correct the four methods one by one until they agree. The rupee labels are then right. The shop's second format still has no way in, and the next change means four edits.

### Optimal

`RupeeFormat` holds the rounding and the pattern `Rs 0.00`. `Labels` keeps the format it was given, and each method is one line that names an exact amount. For `sale` the amount is `paise * (100 - percent)` over 100.

```text
  Labels ------------------> «interface» MoneyFormat
   shelf(paise)          1     text(paise, parts)
   pack(paise, pieces)          ^            ^
   each(paise, pieces)          |            |
   sale(paise, percent)    RupeeFormat   WholeRupees
                                         (the program's own)
```

## Writing The Solution

Make one `Labels`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a label and the extra space is O(1).

Common mistake: Rounding inside `Labels` and formatting afterwards. 101 paise with 1 % off is 99.99 paise and would become 99. When one more rounding follows, the errors add up.

**Calculate exactly, and round once, in the place that writes the text.**
