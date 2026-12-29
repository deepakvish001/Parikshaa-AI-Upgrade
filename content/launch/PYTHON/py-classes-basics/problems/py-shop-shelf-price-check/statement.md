Write a shelf class whose attributes refuse bad values.

**Write the class `Shelf`** with these members:

- `Shelf(price, stock)` makes a shelf.
- `price` can be read and written like an attribute. Only whole numbers from `1` to `10000` are allowed.
- `stock` can be read and written like an attribute. Only `0` to `500` is allowed.
- `value` is `price * stock`. It can be read but **never written**.

A bad price or stock must raise `ValueError`, in the constructor too. A refused write leaves the old number as it was. Writing `value` must raise `AttributeError`.

The program keeps `k` shelf places, numbered from 1, and runs `q` commands:

- `new i p s`: build a new shelf at place `i`. It prints `ok`, or `bad` if it could not be built (place `i` then keeps what it had).
- `price i x` and `stock i x`: write the number. It prints `ok` or `bad`.
- `sell i x`: runs `shelf.stock -= x`. It prints `ok` or `bad`.
- `value i x`: tries `shelf.value = x`. It prints `read only`, or `changed` if the write was accepted.
- `show i`: prints price, stock and value.

For any command except `new` on a place with no shelf, it prints `none`.
