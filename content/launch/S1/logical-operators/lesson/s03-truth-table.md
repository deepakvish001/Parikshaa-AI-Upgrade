A **truth table** lists every combination of true and false and the result. With 2 conditions there are only 4 rows, so you can check any rule completely by hand. The table above is the one to learn.

Two rules, called **De Morgan's laws**, tell you how to flip a joined condition:

- `!(A && B)` is the same as `!A || !B`.
- `!(A || B)` is the same as `!A && !B`.

In words: "not (old enough and tall enough)" means "too young **or** too short". When you flip, `&&` becomes `||` and each part flips. Example 3 uses this: `!(20 <= temp && temp <= 30)` is the same as `temp < 20 || temp > 30`.
