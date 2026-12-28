## Problem

**Find the whole bill from a list of metres and a list of rates in the same order.**

```text
Input                 Output
2                     990.000000
3                     650.000000
2.50 1.00 3.00
120.00 450.00 80.00
2
4.00 -1.50
200.00 100.00
```

The three products are 300, 450 and 240, and together they make 990.

## Understand The Problem

- Place `i` of both lists talks about the same cloth.
- Negative metres mean cloth that went back, so that product is taken off.
- The answer is one number, however long the lists are.

> **Note:** The same sum returns all over machine learning: a model gives each input a weight and adds up the products to get a score.

## Coming Up With The Solution

### Example 1: two pieces and a return

Metres 2, 1 and -3, rates 100, 250 and 50. The products are 200, 250 and -150. The bill grows to 200, then 450, and falls to 300.

**Why this example?** It shows that a minus sign needs no special step; the product carries it.

### Brute force

Walk over the places with a loop, multiply, and add to a running bill. For 40,000 kinds that is 40,000 small Python steps, which is fine here but slow when a model does it millions of times.

### Optimal

NumPy multiplies the arrays place by place and adds the products inside fast compiled code. The work is still one product and one addition for each place, so the time grows with `n`.

## Writing The Solution

Read the input, call `cloth_bill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: Adding first and multiplying later. Total metres times average rate is right only by luck, because it forgets which cloth had which rate.

**Multiply partners first, then add everything.**
