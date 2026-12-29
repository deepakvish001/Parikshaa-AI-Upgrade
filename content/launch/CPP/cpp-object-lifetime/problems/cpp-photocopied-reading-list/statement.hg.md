Class `ReadingList` likho: page counts ki list jo jaanti hai ki original se kitni baar copy hui.

- `ReadingList()` khaali original hai.
- `void add(int pages)` list mein ek book jodta hai.
- `void show() const` `<gen> <books> <total>` print karta hai: generation, books ki ginti aur unke pages ka sum. Original ki generation `0`.
- List copy hone par `photocopy` print hota hai. Copy mein wahi books hain, aur uski generation jis list se copy hui usse ek zyada.

Program teen functions call karta hai: ek list by value leta hai, ek reference se, ek const reference se.
