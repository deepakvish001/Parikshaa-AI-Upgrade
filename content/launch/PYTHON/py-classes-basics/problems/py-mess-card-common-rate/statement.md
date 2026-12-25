The hostel mess charges the same rate per plate to everyone, `30` rupees at the start. The manager may change this common rate. A few students also get a special rate of their own for some time.

**Write the class `MessCard`.**

- The class has an attribute `rate`, equal to `30`, shared by all cards.
- `MessCard(name)` stores `name` and sets the card's own `plates` to `0`.
- `card.eat()` adds one plate.
- `card.bill()` returns `plates` times the rate that holds for this card **now**.

The program around the class changes the common rate with `MessCard.rate = x`, gives one card a special rate with `card.rate = x`, and takes a special rate away again. A card without a special rate must follow the common rate, also one changed after the card was made.
