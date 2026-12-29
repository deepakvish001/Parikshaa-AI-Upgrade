Sarvodaya University ka helper har jawab ke neeche rule book ka link dikhata hai. Students use dabate hain, 90 page ki PDF ke cover par pahunchte hain, aur band kar dete hain. Link ko wo page kholna chahiye jahan rule hai.

Dikkat page numbers ki hai. Viewer file ke har page ko 1 se ginta hai. Par chhapi hui copy mein aage cover, vice chancellor ka sandesh aur contents list hain, bina number ke, isliye uska "page 1" baad mein aata hai.

**`page_link(book, start)` likho.** `start` poori book ke text mein passage ke pehle character ki jagah hai, 0 se gini hui. `book` ek dict hai:

- `folder`: folder ka web address, jo `/` par khatam hota hai;
- `file`: file ka naam, jaisa office ne type kiya;
- `front`: aage ke kitne pages par number nahi chhapa hai;
- `pages`: file ke har page ke liye, kram se, poore text mein wo jagah jahan se page shuru hota hai. Scan kiye hue page mein text nahi hota, isliye wo wahin shuru hota hai jahan agla page. Jo notice PDF nahi balki web page hai, uske liye list khaali hai.

Passage us page par hai jisme uska pehla character hai. Dict return karo:

- `link`: folder, file ka naam, phir `#page=` aur page ka number **file mein gina hua**. Naam mein `A` se `Z`, `a` se `z`, `0` se `9`, `-`, `_`, `.` aur `~` ke alawa har character apne UTF-8 bytes se likha jaata hai, har byte `%` aur do bade hex digits: space `%20` hai.
- `label`: jo student padhta hai: `page 3`, yaani **chhapa hua** number, ya aage ke hisse ke page ke liye `front page 2`, file mein gina hua.

Web page ke liye `#page=...` mat lagao, aur `label` `None` hai.
