Ek snack app jaanna chahta hai ki har city mein users kahan tak pahunchte hain. Uske paas do tables hain. `users` batata hai ki har user kis city mein rehta hai. `events` batata hai ki user ne minute `minute` par ek `step` (`view`, `cart` ya `pay`) kiya. Events kisi order mein nahi hain.

User **cart tak pahuncha** agar uska ek `view` aur baad ka `cart` hai, jahan cart **strictly baad wale minute** par hai aur us view ke zyada se zyada `w` minute baad hai.

User **pay tak pahuncha** agar uske `view`, `cart` aur `pay` strictly badhte minutes par hain, aur pay us view ke zyada se zyada `w` minute baad hai.

User ka koi bhi view chain shuru kar sakta hai.

**`city_funnel(users, events, w)` likho.** `users` mein columns `user`, `city` hain; `events` mein `user`, `minute`, `step`. `users` ki har city ki ek row wala DataFrame return karo, **cities alphabetical order mein**, in columns ke saath:

- `city`
- `viewed`: city ke wo users jinka kam se kam ek `view` hai
- `carted`: jo users cart tak pahunche
- `paid`: jo users pay tak pahunche
- `rate`: `paid / viewed`, aur `viewed` 0 ho to missing (NaN)

Program `rate` ko 4 decimals ke saath aur missing value ko `NaN` print karta hai.
