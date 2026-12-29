## Problem

**Make the slip of a coupon bill agree with the accountant's five rules.**

```text
Input
1
{"lines": [{"item": "bread", "qty": 2, "price": 5000, "rate": 0}, {"item": "plum cake", "qty": 1, "price": 40000, "rate": 18}], "coupon": null, "card": 0}

Output
{"card": 0, "lines": [["bread", 10000, 0], ["plum cake", 40000, 0]], "tax": {"0": 0, "18": 7200}, "to_pay": 57200}
```

There is no coupon, so taxing the full price is right: 7200 on the cake and 57200 in all. This is a day on which till and accountant agree.

## Understand The Problem

- Each rate has its own sum, so it matters which line gets how much of the coupon.
- `spread` gives every line its share, and the shares add up to the coupon.
- The gift card changes only who pays, not what the goods cost.

> **Note:** Whether something lowers the price or only pays for it is a question for the customer's accountant. Ask it before you write the code.

## Coming Up With The Solution

### Example 1: one cake and Rs 10 off

The cake costs Rs 100, the coupon takes Rs 10, the rate is 18 percent. The tax is 18 percent of 90, so 16.20, and the customer owes 106.20. The broken till takes 18 percent of 100 and asks for 108.

**Why this example?** The difference, 1.80, is exactly the tax on the coupon, and that is what the customers found on their slips.

### Brute force

Take one rate at a time and read all the lines for it, with exact fractions. It is slow only in theory, since a bill has few rates.

### Optimal

Work out the coupon and its shares. Put what is left of each line into the sum of its rate, tax each sum once, and add up. Only when the whole debt is known does the gift card pay its part.

## Writing The Solution

Read the input, call `till_slip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per bill and the extra space is O(n).

Common mistake: Lowering the tax by the coupon's percent. It works for plain percent coupons and fails as soon as the maximum is reached or the coupon is for a fixed sum.

**First what it costs, then the tax, then who pays.**
