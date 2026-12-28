## Problem

**Build all products of the columns up to a degree in a fixed order, and count them without building them.**

```text
Input     Output
1         5
2 2 2 0   1.500000 1.000000 2.500000 0.500000 5.000000
1 3       2.000000 -1.000000 4.000000 -2.000000 1.000000
2 -1      9
2         25
3 2 0
5 3 1
```

The room `1 3` becomes 1, 3, 1, 3, 9 and the room `2 -1` becomes 2, -1, 4, -2, 1. The means are taken down each column.

## Understand The Problem

- The order is part of the answer: a model learns one weight per place.
- `once` throws out every list with a repeated number, not only the squares.
- `how_many` needs only `d`, `degree` and `once`, never the data.

> **Note:** A straight-line model on these new columns can bend in the old ones. The price is width: 1000 columns up to degree 3 already give more than 167 million products.

## Coming Up With The Solution

### Example 1: a room with a = 2 and b = 3

Up to degree 3 with repeats: 2, 3, then 4, 6, 9, then 8, 12, 18, 27. That is 2 + 3 + 4 = 9 products, and C(5, 3) - 1 = 9.

**Why this example?** Two columns show the pattern of each degree, and you can check the count by hand.

### Brute force

For every room and every product multiply up to 8 numbers one by one. With 15,500 rooms and 1,286 products that is about 133 million multiplications in Python.

### Optimal

Go degree by degree. The lists come from `combinations_with_replacement`, or `combinations` when the switch is on, already in dictionary order. Each product is one of the degree before times one whole column, so it costs one array multiplication. For the count with repeats, add an imaginary column of ones: every product becomes one of degree exactly $g$ on $d + 1$ columns, which makes C(d + g, g), minus the product of ones only.

## Writing The Solution

Read the input, call `column_products`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · D) and the extra space is O(n · D).

Common mistake: Reading "at most once" as "no squares". The product $x_0 x_0 x_1$ is not a pure power, yet it uses a column twice.

**Count the columns first, then build them from the ones you already have.**
