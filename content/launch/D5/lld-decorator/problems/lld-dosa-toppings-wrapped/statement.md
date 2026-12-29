**Write the classes `Dosa`, `Topping` and `Family`**, so that any dish can be put inside another one and still be asked for its price and its label.

The interface `Dish` is given. It has two methods: `price()` returns whole rupees and `label()` returns a text.

- `Dosa(kind, cost)`: a dish with nothing inside. Its price is `cost` and its label is `kind`.
- `Topping(inside, word, cost)`: a dish around the dish `inside`. Its price is the price of `inside` plus `cost`. Its label is the label of `inside`, then `+`, then `word`: `plain+cheese`.
- `Family(inside)`: the double size of the dish `inside`. Its price is two times the whole price of `inside`, toppings too. Its label is `family(` + the label of `inside` + `)`.

`Topping` and `Family` are dishes themselves, so they can be wrapped again: a topping put on a `Family` is not doubled.

Wrapping never changes the dish inside. One dish may be inside many others.

The program around your classes has a dish of its own, `Special`. Its price is written on a board and **can change after you have wrapped it**. `price()` must always answer with the price of that moment.
