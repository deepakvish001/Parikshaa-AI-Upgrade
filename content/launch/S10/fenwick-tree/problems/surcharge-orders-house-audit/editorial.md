## Problem

**For each question, add the charges of orders a to b that cover house i.**

```text
Input     Output
5 4 5     118
1 3 10    107
2 5 7     0
3 3 100   1
1 5 1     7
3 1 4
3 2 3
1 2 3
5 4 4
2 2 2
```

Each answer counts only orders with numbers inside the span that also include the house.

## Understand The Problem

- The position of an order in the input is its number.
- A question fixes one house and a span of order numbers, not of houses.
- All orders exist before any question, so questions can be answered in any order.

> **Note:** Looking through the span of orders for each question costs m times q in the worst case.

## Coming Up With The Solution

### Example 1: three orders on two houses

Orders are (1,2,5), (2,2,3) and (1,1,4). Ask house 2 for orders 2 to 3. After order 3 house 2 has 8. After order 1 it had 5. The difference 3 is the answer, and it is exactly order 2.

**Why this example?** It shows that the earlier orders are removed by one subtraction, even though we never looked at them again.

### Brute force

Scan orders a to b for every question. With 5·10^4 of each this is up to 2.5·10^9 checks.

### Optimal

The charge from orders a..b is total(b) minus total(a-1), where total(t) is what house i has after order t. Both are single values at known moments. So note for each moment which questions need it. Then replay the orders in their sequence. A binary indexed tree on the differences adds x to houses l..r with two point updates and reads one house with a prefix sum. After order t, serve all questions waiting at t: add the value for b, subtract it for a-1. Moment 0 is all zeros.

## Writing The Solution

Read the input, call `houseCharges`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:surcharge-orders-house-audit-run]]

The time complexity is O((m + q) log n) and the extra space is O(n + m + q).

Common mistake: taking the value after order a instead of a-1, which drops the first order of the span.

**A question about a span of time is two questions about moments; answer them while time moves once.**
