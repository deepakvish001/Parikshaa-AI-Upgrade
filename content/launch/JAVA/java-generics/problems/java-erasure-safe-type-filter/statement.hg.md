Class `Shelf<T>` likho, jo sirf apni kisam ke items rakhe. Run time par Java `T` bhool jaata hai, isliye shelf ko items ki class di jaati hai.

- `Shelf(Class<T> type)`: khaali shelf.
- `boolean offer(Object item)`: `item` `type` ho (subclass bhi) to rakho aur `true` do. `null` aur baaki refuse.
- `int size()`: rakhe items.
- `T get(int i)`: item number `i`, 0 se, aane ke order mein.
- `T[] toArray()`: **nayi** array jiska asli type `type[]` ho, saare items order mein. Use badalne se shelf na badle.

Program mein chaar shelves hain: `Book` ke liye `B`, `Comic` ke liye `C` (`Comic` bhi `Book` hai), `String` ke liye `W` aur `Integer` ke liye `I`.
