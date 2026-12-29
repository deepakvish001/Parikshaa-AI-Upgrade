**Write the classes `DeskAdapter` and `RefillClerk`**, so that old programs keep their wide interface while new ones use small ones, and both see the same goods.

The old interface `OldDesk` has five methods, and many old programs call it. Today `DeskAdapter` has books of its own, so it does not see what comes in through the new roles.

The new small interfaces are given, all with `n` of 1 or more:

- `Counter`: `count(item)` returns how many pieces are there, `0` for an unknown item.
- `Receiver`: `receive(item, n)` takes pieces in. It returns `false`, and changes nothing, if there is no room.
- `Issuer`: `issue(item, n)` gives pieces out. It returns `false`, and changes nothing, if there are fewer than `n`.

`DeskAdapter(counter, receiver, issuer)` is an `OldDesk` and does all its work with these three objects:

- `stockOf(item)`: how many pieces are there.
- `addStock(item, n)`: takes `n` pieces in and returns the new count, or `-1` if there was no room.
- `sell(item, n)`: gives `n` pieces out and returns how many are left, or `-1` if there were not enough.
- `exchange(back, out, n)`: a customer first gets `n` pieces of `out` and then hands in `n` pieces of `back`. It returns `true`, or `false` if there were not enough of `out`; then nothing changes. The two may be the same item. After pieces have gone out there is always room for as many.
- `clear(item)`: gives all pieces out and returns how many that were.

`RefillClerk(counter, receiver, least)` is a new user and needs only two roles:

- `refill(item)`: if there are fewer than `least` pieces, it takes in exactly the missing ones. It returns how many came in: `0` if there were enough already or if there was no room.

The three objects **may be three different ones**. The program hands in its own, and each has only its one role and writes down every move that worked. A call with `n` of 0 is not allowed.

In Python the methods are `stock_of` and `add_stock`.
