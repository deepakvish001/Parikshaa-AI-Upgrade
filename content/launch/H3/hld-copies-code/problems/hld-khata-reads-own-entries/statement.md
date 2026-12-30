**Write a class `Router` that picks a server for each read of a khata app, so that a shop always sees the udhaar entries it has written itself.**

Every entry goes to the primary, which numbers them 1, 2, 3 and so on, all shops together. The replicas, numbered 1 to `n`, copy the entries in that order, each with its own lag.

The program makes one `Router(n, quiet)` and calls three methods. `now` is the time in seconds; it never goes back.

- `wrote(shop, number)`: the primary has taken an entry of `shop` and gave it this number. Return nothing.
- `report(now, replica, number)`: a message from a replica arrives. It says: "I hold all entries up to `number`." A message can be late, so a smaller number may come after a larger one. A replica never loses entries it holds. Return nothing.
- `read(now, shop)`: return the number of the replica that shall answer, or `0` for the primary.

A replica is **fit** for a read when both are true:

- The largest number it has ever reported is at least the number of this shop's last entry. A shop that has written nothing counts as 0.
- Its last message, whatever number it carried, arrived `quiet` seconds ago or less. A replica that has never sent a message is not fit.

Of the fit replicas, return the one you have returned the fewest times so far; on a tie, the smallest replica number. Return `0` only when no replica is fit.

**In Java, C++ and JavaScript.**

- In all three languages `shop` is a string, and `now`, `replica` and `number` are whole numbers. `read` returns a whole number too, and `0` means the primary.
