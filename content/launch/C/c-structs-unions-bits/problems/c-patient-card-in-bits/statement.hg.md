Hospital ka monitor patient ka ek chhota card rakhta hai. Uske fields ye hain:

| field | bits | code mein jagah |
|---|---|---|
| `age` | 7 | bits 0 se 6 |
| `ward` | 4 | bits 7 se 10 |
| `icu` | 1 | bit 11 |
| `oxygen` | 1 | bit 12 |
| `drips` | 3 | bits 13 se 15 |

**Type `Card` in paanch members ke saath unsigned bit fields mein likho, aur do functions.** `unsigned packCard(Card c)` table ki jagahon se code banata hai. `Card unpackCard(unsigned code)` ulta kaam karta hai.

Program card ke members ko **seedha** badalta hai. Field se badi value ke sirf neeche ke bits bachte hain, jaise unsigned bit fields mein hota hai: 3 bits mein 7 drips plus 1 se 0 milta hai.
