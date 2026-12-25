A college mess sells three things, and each has its own way of charging.

**Write an abstract class `Dish` with a pure virtual function `int cost() const`, and three classes built on it.** `Dish` needs a virtual destructor.

- `Thali(r)`: a thali with `r` extra rotis costs `60 + 8 * r`.
- `Chai(c)`: `c` cups at 12 each, but every third cup is free.
- `Sweet(p)`: `p` pieces at 25 each. If `p` is 4 or more, 10 is taken off the total once.

The program around the classes is written for you. It keeps all orders in one `vector<unique_ptr<Dish>>`, asks each one for its cost, and prints every cost and the total.
