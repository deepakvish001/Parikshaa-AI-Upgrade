Har city me gino ki view, cart, pay funnel ke har step tak kitne users pahunche.

`users` me columns `user`, `city` hain; `events` me `user`, `minute`, `step` (`view`, `cart` ya `pay`). Events kisi order me nahi hain.

- User **cart tak pahuncha** agar uska ek `view` aur baad ka `cart` hai, jahan cart **strictly baad wale minute** par hai aur us view ke zyada se zyada `w` minute baad hai.
- User **pay tak pahuncha** agar uske `view`, `cart` aur `pay` strictly badhte minutes par hain, aur pay us view ke zyada se zyada `w` minute baad hai.
- User ka koi bhi view chain shuru kar sakta hai.

**`city_funnel(users, events, w)` likho.** `users` ki har city ki ek row wala **DataFrame return karo**, **cities alphabetical order me**, in columns ke saath:

- `city`
- `viewed`: city ke wo users jinka kam se kam ek `view` hai
- `carted`: jo users cart tak pahunche
- `paid`: jo users pay tak pahunche
- `rate`: `paid / viewed`, aur `viewed` 0 ho to missing (NaN)

Program `rate` ko 4 decimals ke saath aur missing value ko `NaN` print karta hai.
