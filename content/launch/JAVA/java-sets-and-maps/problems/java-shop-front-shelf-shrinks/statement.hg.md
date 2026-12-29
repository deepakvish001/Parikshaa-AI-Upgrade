Class `Shelf(int room)` likho, jisme limited items. Item tab *use* hota hai jab rakha, dobara rakha ya dekha jaaye; jagah na ho to sabse lambe time se use na hua item jaata hai.

- `String place(String item, int price)`: item is price ke saath rakho, ya price badlo. `room` se zyada items ho jaayein to sabse purana-used jaata hai; uska naam do, ya `null`.
- `int use(String item)`: shelf wale item ka price (use ginta hai), ya `-1`.
- `List<String> resize(int room)`: naya room. Zyada items rahne tak sabse purana-used jaata hai; unke naam jaane ke order mein do.
- `int count()`: shelf par items.

Program do shelves banata hai.
