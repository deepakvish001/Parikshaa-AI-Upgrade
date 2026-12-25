A dairy farm keeps its cows in a `list<Cow>`, in the order they came. Some cows wear a bell: they are family favourites and are never sold. The farmer keeps an iterator to every belled cow. A `Cow` **cannot be copied or moved**.

**Write these two functions:**

- `list<Cow>::iterator addCow(list<Cow>& herd, int tag, int weight, bool bell)`: puts a new cow at the end and returns an iterator to it.
- `int sellLight(list<Cow>& herd, int limit)`: removes every cow **without a bell** whose weight is **less than** `limit`, and returns how many left. The others keep their order, and iterators to them must stay valid.

A `Cow` has the fields `tag`, `weight` and `bell`. The program around the functions is written for you. The herd can be large, so one sale should walk through it only once.
