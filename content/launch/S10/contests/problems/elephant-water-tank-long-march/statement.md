An elephant marches past `n` stations in order. Its body holds at most `C` litres of water. Station `i` has a value `a[i]`: reaching it, the elephant's water changes by `a[i]`. A positive value is a water hole (water above `C` is lost), and a negative value is a dry stretch that uses water up.

The elephant **collapses** at a station if its water drops **below 0** there. Exactly 0 is still fine.

You get `q` operations, in order:

- `1 i v`: the value of station `i` becomes `v`.
- `2 l w`: a march starts just before station `l` with `w` litres and walks `l, l + 1, ..., n`. **Which is the first station where the elephant collapses, or `-1` if it gets past station `n`?** A march changes nothing for later operations.

Write the function `longMarch(C, a, ops)` (in Python and C: `long_march`) that returns the answers of the operations of type 2, in order.
