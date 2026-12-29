**`join_matches(cards, matches, apart)` likho**: milte hue cards ko groups mein jodo, har patient ka ek group, aur jo jodna sahi ho hi nahi sakta use refuse karo.

Eye camp wali charity ne har match jod diya: card 1 ko card 2 se, card 2 ko card 3 se, aur aise hi aage. Kamzor matches ne poore parivaar ek "patient" mein jod diye.

- `cards`: dicts jinme `id` aur `born` (saal, ya `None`) hain;
- `matches`: lists `[id, id, score]`;
- `apart`: lists `[id, id]`, do cards jo pakka **do alag log** hain.

Shuru mein har card apna ek group hai. Matches ko **sabse bade score se** lo, barabar score list ke kram se. Har match ke liye:

1. Dono cards pehle se ek hi group mein hain: kuch mat karo.
2. Warna us group ko dekho jo jodne par **banega**, dono groups ke saare cards ke saath. Match **refuse** hota hai agar us group mein aa jaate
   - `born` ke do alag saal (`None` kisi ke khilaaf nahi hai), ya
   - `apart` ki kisi jodi ke dono cards.
3. Warna dono groups ek ho jaate hain.

Refuse kiya hua match dobara nahi aazmaaya jaata.

**Ek dict return karo**:

- `groups`: har group ki ids ki list, akele cards bhi, kisi bhi kram mein;
- `refused`: refuse kiye hue matches `[id, id]`, jaise `matches` mein likhe hain, usi kram se jisme tumne refuse kiye.
