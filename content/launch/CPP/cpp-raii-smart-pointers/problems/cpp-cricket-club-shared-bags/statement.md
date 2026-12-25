In a cricket club, several members may share one kit bag. A bag is thrown away **at once** when no member shares it any more.

**Write the class `KitRoom`.** The program gives you `struct Bag { int id; }`, made with `Bag(id)`; `Bag::alive` counts the bags that exist. Your class offers:

- `KitRoom(int n)`: members `1` to `n`, none has a bag.
- `void buy(int m, int id)`: member `m` leaves the old bag and owns a new one.
- `void join(int m, int other)`: `m` now shares the very bag of `other`. If `other` has none, `m` has none too.
- `void leave(int m)`: `m` has no bag now.
- `long holders(int m) const`: how many members share the bag of `m`, or `0`.
- `int bagOf(int m) const`: the id of that bag, or `-1`.
