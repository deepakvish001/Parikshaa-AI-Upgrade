**`page_link(book, start)` likho: wo link banao jo rule book ko passage wale page par khole, aur wo label jo student padhta hai.**

University ke links lambi PDF ka cover kholte hain. Viewer file ke har page ko 1 se ginta hai, par aage ke pages par number nahi chhapa, isliye chhapa hua "page 1" baad mein aata hai.

`start` poori book ke text mein passage ke pehle character ki jagah hai, 0 se gini hui. `book` ek dict hai:

- `folder`: folder ka web address, jo `/` par khatam hota hai;
- `file`: file ka naam, jaisa type hua;
- `front`: aage ke kitne pages par number nahi chhapa;
- `pages`: file ke har page ke liye, kram se, text mein wo jagah jahan wo shuru hota hai. Scan kiye page mein text nahi hota, isliye wo wahin shuru hota hai jahan agla. Web page (PDF nahi) ke liye list khaali hai.

Passage us page par hai jisme uska pehla character hai. **Dict return karo:**

- `link`: folder, file ka naam, phir `#page=` aur page ka number **file mein gina hua**. Naam mein `A` se `Z`, `a` se `z`, `0` se `9`, `-`, `_`, `.` aur `~` ke alawa har character apne UTF-8 bytes se likha jaata hai, har byte `%` aur do bade hex digits: space `%20` hai.
- `label`: `page 3`, yaani **chhapa hua** number, ya aage ke page ke liye `front page 2`, file mein gina hua.

Web page ke liye `#page=...` mat lagao, aur `label` `None` hai.
