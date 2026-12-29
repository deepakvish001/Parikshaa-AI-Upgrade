Write two functions on a `list<Cow>`, where a `Cow` **cannot be copied or moved**. It has the fields `tag`, `weight` and `bell`.

- `list<Cow>::iterator addCow(list<Cow>& herd, int tag, int weight, bool bell)`: put a new cow at the end and return an iterator to it.
- `int sellLight(list<Cow>& herd, int limit)`: remove every cow **without a bell** whose weight is **less than** `limit`, and return how many left. The others keep their order, and iterators to them must stay valid.

The program keeps an iterator to every belled cow. The herd can be large, so one sale should walk through it only once.
