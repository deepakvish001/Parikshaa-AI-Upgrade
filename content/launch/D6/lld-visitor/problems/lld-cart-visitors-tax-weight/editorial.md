## Problem

**Answer many questions about a mixed cart without writing the answers into the goods.**

```text
Input                 Output
6                     51
book atlas 300 40     2120
fruit mango 90 1500   book:atlas fruit:mango:1500g lamp:sun:9w
lamp sun 250 400 9
tax
weight
labels
```

The fruit costs 135, and 5 % of it is 6; the lamp pays 45. The weights 220, 1500 and 400 make 2120.

## Understand The Problem

- `accept` is the only thing the goods know about questions.
- Each visitor holds one question for all kinds, so the whole tax rule can be read in one place.
- The result lives in the visitor object, so two visitors never disturb each other.

> **Note:** Two calls choose the code: the item chooses the method, the visitor chooses the rule. This is called double dispatch.

## Coming Up With The Solution

### Example 1: a small shop bill

Two lamps of 30 rupees are in the cart. Each calls `visitLamp` on the tax visitor. 18 % of 30 is 5 each time, so the total is 10, not the 10.8 rounded at the end.

**Why this example?** It shows who calls whom, and that rounding belongs inside the visit of one item.

### Brute force

Give every kind of goods the methods `tax`, `weight` and `label`. It works today. Tomorrow's question about cost opens all three classes again, and the shop's rules lie in pieces.

### Optimal

The kinds of goods stay the same and the questions grow, so make the questions the classes. `Cart` keeps the goods and knows only `accept`. `Book` calls `visitBook` with itself; no class is asked anywhere. The program's `CostVisitor` fits without a change. The price: a new kind of goods means a new method in every visitor.

```text
  Cart ---0..*---> «interface» Item        «interface» Visitor
  add, visit         accept(visitor) ----> visitBook, visitFruit,
                       ^    ^    ^         visitLamp
                       |    |    |           ^    ^    ^    ^
                    Book  Fruit  Lamp        |    |    |    |
                                           Tax Weight Label Cost
                                                    (the program's)
```

## Writing The Solution

Make one `Cart`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) for a question and the extra space is O(n).

Common mistake: Letting `Cart` look at the class of the visitor or of the item. The three known visitors work, and the fourth gets no goods.

**Use a visitor when the kinds are settled and the questions are not.**
