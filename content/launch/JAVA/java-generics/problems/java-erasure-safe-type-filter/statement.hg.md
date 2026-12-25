Gaon ki library mein mila-jula dher aata hai: books, comics, kaagaz ke notes aur token numbers. Har shelf sirf apni qism rakhti hai. `Comic` bhi ek `Book` hai.

**Class `Shelf<T>` likho.** Run time par Java bhool jaata hai ki `T` kya tha, isliye shelf ko uske items ki class di jaati hai.

- `Shelf(Class<T> type)` khaali shelf banata hai.
- `boolean offer(Object item)` agar `item` ek `type` hai (subclass bhi chalega) to use rakhta hai aur `true` return karta hai. `null` aur baaki cheezein mana hoti hain.
- `int size()` rakhe hue items ki ginti hai.
- `T get(int i)` item number `i` hai, 0 se ginti, aane ke order mein.
- `T[] toArray()` ek **naya** array return karta hai jiska asli type `type[]` ho, saare rakhe hue items order mein. Use badalne se shelf nahi badalni chahiye.

Class ke aas paas ka program likha hua hai. Usmein chaar shelves hain: `Book` ke liye `B`, `Comic` ke liye `C`, `String` (notes) ke liye `W` aur `Integer` (tokens) ke liye `I`.
