A hospital monitor keeps a small card for a patient. Its fields are:

| field | bits | place in the code |
|---|---|---|
| `age` | 7 | bits 0 to 6 |
| `ward` | 4 | bits 7 to 10 |
| `icu` | 1 | bit 11 |
| `oxygen` | 1 | bit 12 |
| `drips` | 3 | bits 13 to 15 |

**Write the type `Card` with these five members as unsigned bit fields, and two functions.** `unsigned packCard(Card c)` builds the code from the places in the table. `Card unpackCard(unsigned code)` does the reverse.

The program changes the members of the card **directly**. A value too large for a field keeps only its lowest bits, as unsigned bit fields do: with 3 bits, 7 drips plus 1 gives 0.
