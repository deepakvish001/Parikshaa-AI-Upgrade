When a line has several operators, the computer follows an order, called **precedence**:

1. Brackets `( )` first.
2. Then `*`, `/` and `%`, from left to right.
3. Then `+` and `-`, from left to right.

So `2 + 3 * 4` is `2 + 12 = 14`, and `(2 + 3) * 4` is `5 * 4 = 20`. Operators of the same level go left to right: `10 - 4 - 3` is `(10 - 4) - 3 = 3`, and `20 / 2 * 5` is `(20 / 2) * 5 = 50`, not `20 / 10 = 2`.

A common trap with whole numbers: `price * 30 / 100` and `price / 100 * 30` look the same in maths, but they are not in code. For price 50: `50 * 30 / 100 = 1500 / 100 = 15`, while `50 / 100 * 30 = 0 * 30 = 0`. **Multiply before you divide** when you want a percentage of a whole number.

> **Note:** When you are not sure of the order, add brackets. They cost nothing and make the code easy to read.
