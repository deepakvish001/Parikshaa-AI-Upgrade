Meera's grandmother in Udaipur plans everything around the week: the vegetable market comes on Thursday, the temple fair on Sunday. People keep asking her: "The wedding is `k` days from today. Which day of the week will that be?" Meera wants to write a program that answers for her.

The days have numbers: **0 is Monday**, 1 is Tuesday, 2 is Wednesday, 3 is Thursday, 4 is Friday, 5 is Saturday and **6 is Sunday**. After Sunday comes Monday again.

You get `t` questions. Each one gives today's day number `d` and a number of days `k`. **For each question, print the name of the day that comes `k` days after today.**

Some things to keep in mind:

- `k` can be 0. Then the answer is today itself.
- `k` can be as big as 10^18. This does **not** fit in a 32-bit `int`.
- Print the name exactly like this: `Monday`, `Tuesday`, `Wednesday`, `Thursday`, `Friday`, `Saturday`, `Sunday`.

Write it with three functions:

- `dayAfter(d, k)` returns the day number (0 to 6) that comes `k` days after day `d`;
- `dayName(d)` returns the **name** of day number `d` as text, for example `dayName(0)` returns `Monday`;
- `solve()` handles one question: it reads `d` and `k` and prints `dayName(dayAfter(d, k))`. Your `main` reads `t` and calls `solve()` `t` times.
