Ek school library mein issue slips ka dher hai. Har slip par slip number aur book id hai. Catalogue ko zyaada tar kitaabon ka `title` aur `shelf` number pata hai, par kuch purani kitaabein kabhi likhi hi nahi gayin.

**Function `fill_slips(slips, books)` likho.** `slips` mein columns `slip`, `book_id` hain. `books` mein columns `book_id`, `title`, `shelf` hain, aur usme koi `book_id` repeat nahi hota.

Ek pair `(found, report)` return karo:
- `found` un slips ki ginti hai jinki kitaab catalogue mein hai.
- `report` ek DataFrame hai jisme columns `slip`, `title`, `shelf` hain, **har** slip ke liye ek row, usi order mein jisme `slips` hai. Jo kitaab catalogue mein nahi, uska `title` `UNKNOWN` aur `shelf` `-1` hoga. `shelf` integer column hona chahiye.

Program pehle `found` print karta hai, phir `report` ki har row `slip title shelf` ki tarah.
