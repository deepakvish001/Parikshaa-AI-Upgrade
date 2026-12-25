Ek traffic control room `n` signals sambhalta hai. Har signal red ya green hai. Officer unhe **cards** se badalta hai. Ek card par teen alag signals likhe hain. Use har baar chalane par theek yehi teen signals badalte hain: red green ho jaata hai aur green red. Desk ka koi bhi card, jitni baar chaho, kisi bhi kram me chala sakte ho.

Room ke log me `q` lines hain. Line `i` minute `i` par likhi jaati hai.

- `1 e a b c`: signals `a, b, c` wala card desk par aata hai. Wo abhi se minute `e` tak kaam karta hai, minute `e` bhi shaamil. Uske baad wo bekaar hai.
- `2 k s_1 ... s_k`: officer ki ek wish hai: ant me **theek** yehi `k` signals badle hon, aur baaki sab pehle jaise hon.

**Har wish ke liye wo aakhri minute batao jab use ab tak aaye cards se poora kiya ja sakta hai.** Ek wish ka saara card ka kaam ek hi minute me hota hai, un cards se jo us minute par chalte hain. Agar wo abhi bhi nahi ho sakti, to jawab `0` hai. Wish sirf ek sawaal hai: kuch badla nahi jaata.

Function `lastMinutes(n, events)` likho (Python aur C me: `last_minutes`) jo jawab kram se lautaye.
