## Problem

**Let dishes be put around dishes, each adding its own price and words.**

```text
Input               Output
7                   70
dosa a plain 40     plain+cheese+onion
top b a cheese 20   40
top c b onion 10    plain+cheese
price c
label c
price a
label b
```

The question to `c` goes inward: onion asks cheese, cheese asks the dosa. The answers come back as 40, 60 and 70.

## Understand The Problem

- A `Topping` has a dish and is a dish. That is why it fits around anything, and anything fits around it.
- `Family` doubles whatever the inner dish answers. What lies outside it is not doubled.
- Nothing is written into the inner dish, so it can be sold alone or be in two orders.

> **Note:** This is the decorator pattern: same interface outside, one more duty inside.

## Coming Up With The Solution

### Example 1: a masala dosa in the family size

A dosa for 30, masala for 15 around it, the family size around that, chutney for 5 on top. Asked for the price, the chutney waits for the family size, which waits for the masala: 45, then 90, then 95.

**Why this example?** One topping is inside the doubling and one outside, so the order can be seen in the number.

### Brute force

Give one class a list of toppings and a flag for the family size. The flag does not say which toppings came first, and every new idea opens that class again.

### Optimal

Three small classes with one interface. A wrapper keeps the inner dish, passes the question on, and changes the answer a little. It never asks which class is inside, so the program's `Special` works at once.

```text
              «interface»
                 Dish <-----------------+
           price(), label()             |
      ^        ^         ^        ^     | inside (1)
      |        |         |        |     |
    Dosa    Special    Topping  Family  |
         (the program's)  |        |    |
                          +--------+----+
```

## Writing The Solution

Make one `Topping`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) for a question, k wrappers and the extra space is O(1) for a wrapper.

Common mistake: Taking `inside.price()` in the constructor. It looks the same until the board changes; then the wrapper goes on telling yesterday's price.

**A wrapper keeps the object, not its answer.**
