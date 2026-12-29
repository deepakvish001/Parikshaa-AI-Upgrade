You get `n` items, then `m` updates. Each item is one record with two fields: a **code** (like `RICE` or `DAL2`) and a **quantity**. Each update is a code and a change, such as `+5` or `-3`.

**Apply the updates in order, then print every item's code and final quantity, in the input order.**

- An update adds `delta` to the quantity of the item with that code.
- A quantity can **never go below 0**. If an update would make it negative, **ignore that update**: the quantity stays as it was. An update that makes it exactly `0` is fine.
- Every update uses a code from the list, and the codes in the list are all different.

Keep each item as a record: `struct Item` in C++, `static class Item` in Java. Then write one function:

- `applyUpdate(stock, code, delta)` takes the list of items, a code and a change, and changes the matching item **in place**. It returns nothing.

In C++ the list must be passed by reference, `vector<Item>& stock`, so the change reaches `main`. The starter code already reads the input, calls `applyUpdate` once for each update, and prints the list.
