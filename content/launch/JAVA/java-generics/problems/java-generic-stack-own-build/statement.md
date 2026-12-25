At the mess counter there are two piles. One holds steel plates, each with a number painted on it. The other holds paper chits, each with a student's name. New things go on **top**, and only the top thing can be taken away.

**Write the generic class `Pile<T>`** with these methods:

- `void push(T item)` puts `item` on top.
- `T pop()` removes the top item and returns it. It returns `null` if the pile is empty.
- `T look(int depth)` returns the item at that depth without removing it. Depth `1` is the top, `2` is the one under it. It returns `null` if the pile has fewer than `depth` items.
- `int size()` returns how many items the pile has.

The program around the class is written for you. It makes a `Pile<Integer>` for the plates and a `Pile<String>` for the chits, and uses both at the same time. A pile has no fixed limit.
