Issue slips me har kitaab ka title aur shelf jodo, tab bhi jab kitaab catalogue me na ho.

**Function `fill_slips(slips, books)` likho.** `slips` me columns `slip`, `book_id` hain. `books` me columns `book_id`, `title`, `shelf` hain, aur usme koi `book_id` repeat nahi hota.

**Ek pair `(found, report)` return karo:**
- `found` un slips ki ginti hai jinki kitaab catalogue me hai.
- `report` ek DataFrame hai jisme columns `slip`, `title`, `shelf` hain, **har** slip ke liye ek row, usi order me jisme `slips` hai. Jo kitaab catalogue me nahi, uska `title` `UNKNOWN` aur `shelf` `-1` hoga. `shelf` integer column hona chahiye.

Program pehle `found` print karta hai, phir `report` ki har row `slip title shelf` ki tarah.
