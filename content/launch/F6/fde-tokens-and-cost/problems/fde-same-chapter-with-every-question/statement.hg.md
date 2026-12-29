Homework helper har sawaal ke saath usi tarah ke text bhejta hai: marking rules, chapter, bachche ke baare mein ek note, aaj ki date, aur aakhir mein sawaal. Vendor ka vaada hai ki dohraaya hua text dasve hisse ka padta hai. Tuition company ka engineer poochta hai, "Phir hamare invoice par lagbhag kuch bhi cached kyun nahi hai?" Text tabhi sasta hai jab wo **pehle word se hi** dohraaya jaaye. Isliye parts ka order daam tay karta hai, aur sabse achha order dhoondne ke liye tumhare paas log hai.

**`best_order(parts, calls, ttl, least, price, cached_price)` likho.** `parts` mein parts ke naam aaj ke order mein hain. Saari calls ke liye ek hi order hota hai. Sawaal hamesha aakhir mein jaata hai aur kabhi cached nahi hota. Har call ek dict hai:

- `at`: uska time seconds mein. Calls time ke kram mein hain; barabar time wali do calls mein list ki pehli wali pehle hui.
- `parts`: har naam ke liye `[version, tokens]`, jaise `{"chapter": ["light, page 4", 3000]}`. Wahi naam aur wahi version matlab wahi text aur utne hi tokens.
- `question`: sawaal ke tokens.

Kisi order ke liye vendor call ke saath ye karta hai:

- **Cached shuruaat** aage se parts ki wo sabse lambi line hai jiske saare versions pehle ki **ek hi** call jaise hain, aur wo call zyada se zyada `ttl` seconds pehle thi. Sirf poore parts ginte hain.
- Us shuruaat mein `least` se kam tokens hon to is call ke liye kuch bhi cached nahi hai.
- Cached tokens par `cached_price` lagta hai, baaki sab par aur sawaal par `price`, dono million tokens ke paise mein. Million se divide mat karo.

Ek dict return karo: `order`, parts ka wo order jiska poore log ka bill sabse kam hai; `bill`, wo bill; aur `now`, aaj ke order ka bill. Kai orders barabar saste hon to wo lo jo aage se sabse kam badalta hai: parts ki aaj ke order wali jagah ek ek karke milao, aur pehle fark par chhoti wali lo.
