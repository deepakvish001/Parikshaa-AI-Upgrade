**Write the function `chain(items)`**, which builds views of a list of trains, step by step. A train is an object `{ name, platform, delay }`. Each step makes a new view, and **the earlier view must stay as it was**, because other views are built from it too.

`chain(items)` returns an object with these methods:
- `where(test)`: a new view keeping the items for which `test(item, index)` is true.
- `change(fn)`: a new view holding `fn(item, index)` in place of every item.
- `sortedBy(key)`: a new view ordered by the number `key(item)`, smallest first; equal numbers keep their order.
- `first(k)`: a new view with the first `k` items, or all of them if there are fewer.
- `list()`: the items of the view as an array.

`index` is the position inside the view the step is applied to, starting at 0. The program may change the array that `list()` gave it; this must not change any view.
