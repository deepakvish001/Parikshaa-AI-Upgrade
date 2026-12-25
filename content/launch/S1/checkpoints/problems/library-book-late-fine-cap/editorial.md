## Problem

**Find the fine for a book kept for d days.**

```text
Input   Output
30 50   50
```

The book is out for 30 days. 7 are free, so 23 days are paid, which makes 69 rupees. The price is 50, so the fine is 50.

## Understand The Problem

- `d` is the number of days the book was out.
- `p` is the price of the book and also the highest fine.
- Up to 7 days the fine is 0.

> **Note:** There are two limits: the paid days cannot be below 0, and the fine cannot be above the price.

## Coming Up With The Solution

### Example 1: a book back after two weeks

Take 14 days and a price of 100. The first 7 days are free, so 7 days are paid. 7 times 3 is 21 rupees. 21 is not more than 100, so the fine stays 21. With a price of 15 the same book would cost only 15.

**Why this example?** It shows the normal case, and with a small price it shows the limit too.

### Brute force

Count day by day and add 3 for each day after the 7th, stopping at the price. It works, but it repeats the same addition many times.

### Optimal

The late days are `d - 7`, and 0 if that is negative. The fine is the late days times 3. If the fine is larger than `p`, make it `p`. A few comparisons give the answer at once.

## Writing The Solution

Read the input, call `libraryFine`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:library-book-late-fine-cap-run]]

The time complexity is O(1) and the extra space is O(1).

Common mistake: forgetting the case of 7 days or fewer. Then the program prints a negative fine.

**Check the lowest and the highest value your answer may take.**
