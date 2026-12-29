## Problem

**Keep a cart in which the total is always the total of its lines, and which outsiders can read but not touch.**

```text
Input           Output
8               yes
add rice 50 2   yes
add tea 10 3    130
total           yes
change tea 5    150
total           rice:50:2 tea:10:5
lines           yes
remove rice     50
total
```

100 for rice and 30 for tea are 130. Five pieces of tea make 150, and without the rice 50 is left.

## Understand The Problem

- A price belongs to the line, not to each addition.
- A refusal comes before the first change, or half of a refused call stays behind.
- A `Line` has open fields, so whoever holds one can change it.

> **Note:** One fact kept in one place cannot contradict itself.

## Coming Up With The Solution

### Example 1: a stationery bill

Pens go in at 8, five of them: 40. Two more go in at 9, so seven pens cost 63 and not 58. The program asks for the lines and sets its pens to 0. The cart still answers 63. Thirteen pens fit, fourteen more are refused.

**Why this example?** The step from 40 to 63 is where a running total goes wrong.

### Brute force

Keep a number `sum` beside the lines and correct it in every method. It makes `total()` quick, but there are now two truths. A new price for old pieces, a change to 0 and a refused call are each a chance to forget one of them.

### Optimal

Keep the lines alone, in order, one for each name. `total()` adds them up. `add` works out the new number of pieces first, refuses if it is too large, and only then sets price and quantity together. `change` to 0 uses `remove`, so taking a line out is written once. `lines()` builds a new `Line` for each line: the list is new, and so is everything in it.

```text
   Cart                      1    0..20 pieces each
   - lines (hidden)  ------------> Line
   ----------------------    0..*  name, price, quantity
   add, change, remove
   total()  = sum over the lines
   lines()  ---- copies ----> [Line, Line, ...]
                                  ^
                                  |  edit, empty
                              the program
```

## Writing The Solution

Make one `Cart`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) for a call, n the number of lines and the extra space is O(n), and O(n) for each list given out.

Common mistake: Copying the list and not the lines. The caller can then empty its list safely, but `edit` still reaches the cart, because both lists point to the same objects.

**Store a fact once, work out the rest, and copy as deep as the caller can write.**
