Log ek line me khade hain, aur sabse aage wale ko serve kiya jaata hai. Ye events process karo:

- `join v`: card `v` wala **aakhir** me khada hota hai;
- `vip v`: card `v` wala seedha **sabse aage** jaata hai;
- `serve`: aage wale ko serve kiya jaata hai aur wo nikal jaata hai. Line khaali ho to kuch nahi hota.

**Har `serve` par serve hue card number ko print karo, ya koi na ho to `empty`. Har din ke ant me line aage se peechhe tak print karo, ya `empty`.** Har din khaali line se shuru hota hai.

Line ko `head` aur `tail` wali singly linked list rakho. Teen functions likho, `join(v)`, `vip(v)` aur `serve()`, har ek O(1). `head` aur `tail` un tak kaise pahunchte hain wo language par hai; starter code me dikhta hai.

Asli nodes bana sakte ho, ya arrays me rakho (array pool): node `i` ka card number `val[i]` aur agla node `nxt[i]` hai, aur node `0`, `nullptr` / `null` ka kaam karta hai.

> **Note:** Din ke beech me line khaali ho kar dobara bhar sakti hai. Aakhri aadmi serve hote hi `head` aur `tail` **dono** null hone chahiye. Khaali line me `join` ya `vip` se aane wala head **aur** tail dono hai.
