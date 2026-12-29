Keep a book of flats and predict rents from a least-squares line fitted to exactly the flats in the book at that moment.

The line has a starting weight: $\hat{y} = w_0 + \sum_j w_j x_j$, where $x_j$ is feature $j$ of a flat. The weights make the sum of $(y - \hat{y})^2$ over the flats in the book smallest, with $y$ the rent.

**Write the class `RentBook`** with these methods:

- `RentBook(d)`: an empty book for flats with `d` features;
- `add(x, rent)`: write one flat in, `x` is a 1-D array of `d` whole numbers;
- `remove(x, rent)`: strike one flat out. A flat with exactly these numbers is in the book. If it is there several times, only one of them goes;
- `predict(x)`: return the predicted rent of a flat with features `x`. If the book holds fewer than `d + 1` flats, return `None`. The book may become empty and fill up again.

Whenever `predict` is called with `d + 1` flats or more in the book, they decide the line in exactly one way.

There can be 30,000 calls, and thousands of flats in the book. Going through the whole book for each question is too slow.
