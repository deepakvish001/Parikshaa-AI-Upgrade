Har library member ki page counts ki ek reading list hai. Dost aksar uski photocopy lekar us par likhte hain.

**Class `ReadingList` likho.**

- `ReadingList()` ek khaali original hai.
- `void add(int pages)` list mein ek book jodta hai.
- `void show() const` `<gen> <books> <total>` print karta hai: generation, books ki ginti aur unke pages ka jod. Original ki generation `0` hoti hai.
- List copy karne par `photocopy` print hota hai. Copy mein wahi books hoti hain, aur uski generation us list se ek zyada hoti hai jisse wo copy hui.

Program teen functions call karta hai: ek list ko by value leta hai, ek by reference, ek by const reference.
