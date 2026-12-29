Prompt ke parts ka wo order dhoondo jisme model calls ke log ka bill sabse kam ho.

Homework helper har sawaal ke saath usi tarah ke text bhejta hai: marking rules, chapter, bachche ke baare mein note, date. Vendor dohraaya hua text saste mein deta hai, par tabhi jab wo **pehle word se hi** dohraaya jaaye, aur invoice par lagbhag kuch bhi cached nahi hai.

**`best_order(parts, calls, ttl, least, price, cached_price)` likho.** `parts` mein parts ke naam aaj ke order mein hain. Saari calls ke liye ek hi order hota hai. Sawaal hamesha aakhir mein jaata hai aur kabhi cached nahi hota. Har call ek dict hai:

- `at`: uska time seconds mein. Calls time ke kram mein hain; barabar time wali do calls mein list ki pehli wali pehle hui.
- `parts`: har naam ke liye `[version, tokens]`, jaise `{"chapter": ["light, page 4", 3000]}`. Wahi naam aur version matlab wahi text aur utne hi tokens.
- `question`: sawaal ke tokens.

Kisi order ka bill:

1. Call ki **cached shuruaat** aage se poore parts ki wo sabse lambi line hai jiske saare versions pehle ki **ek hi** call jaise hain, jo zyada se zyada `ttl` seconds pehle thi.
2. Usme `least` se kam tokens hon to is call ke liye kuch bhi cached nahi hai.
3. Cached tokens par `cached_price` lagta hai, baaki sab par aur sawaal par `price`, dono million tokens ke paise mein. Million se divide mat karo.

**Dict return karo:**

- `order`: wo order jiska poore log ka bill sabse kam hai. Kai barabar saste hon to unke parts ki aaj ke order wali jagah ek ek karke milao, aur pehle fark par chhoti wali lo;
- `bill`: wo bill;
- `now`: aaj ke order ka bill.
