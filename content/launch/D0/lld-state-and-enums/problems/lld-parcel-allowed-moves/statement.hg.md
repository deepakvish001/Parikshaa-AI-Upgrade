**`Parcel` class likho**, jiska status sirf allowed moves par chal sakta hai; koi aur move mana hota hai aur kuch nahi badalta.

`Status` enum diya hua hai, is kram mein: `BOOKED`, `PICKED`, `HUB`, `OUT`, `DELIVERED`, `RETURNED`, `CANCELLED`.

Ye moves allowed hain, aur koi nahi:

- `BOOKED` se: `PICKED`, `CANCELLED`
- `PICKED` se: `HUB`
- `HUB` se: `OUT`
- `OUT` se: `HUB` (ghar par koi nahi tha), `DELIVERED`, `RETURNED`
- `DELIVERED`, `RETURNED` aur `CANCELLED` se: koi nahi

Class:

- `Parcel()`: naya parcel `BOOKED` hota hai.
- `status()` abhi ka status return karta hai.
- `moveTo(status)` move karta hai aur true return karta hai. Allowed na ho to false return karta hai aur kuch nahi badalta. Abhi wale status par hi move karna bhi allowed nahi hai.
- `moves()` batata hai ki ab tak kitne moves hue. Mana hue moves nahi ginte.
- `nextStatuses()` yahan se allowed statuses ki list deta hai, enum ke kram mein. **Har baar nayi list hoti hai**: tumhari class ke aas paas ka program mili hui list ko khaali kar deta hai, aur isse kisi parcel ka nuksaan na ho.
- `isClosed()` true return karta hai jab koi move allowed na bacha ho.

Program kai parcels ko baari baari chalata hai.

Python mein methods ke naam `move_to`, `next_statuses` aur `is_closed` hain.
