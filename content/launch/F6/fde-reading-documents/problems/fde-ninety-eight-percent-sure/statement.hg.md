Purani jaanch se nikalo ki har field ke liye model ko kitna pakka hona chahiye, aur naye papers ke wo fields batao jo insaan ko jaanchne hain.

Customs broker ka model har value ke saath batata hai ki wo kitna pakka hai, 0 se 100 tak. Har field ke liye is number ka matlab alag hai: pakke tariff codes aksar galat the, aur kam pakke invoice numbers hamesha sahi.

**`plan_review(history, papers, limit, least)` likho.**

- `history`: `{"field", "sure", "right"}` ki list, yaani clerks ne jo jaancha: field, model kitna pakka tha, aur uski value sahi thi ya nahi.
- `papers`: `{"id", "fields"}` ki list, jisme `fields` har field ke liye `{"value", "sure"}` deta hai.

Ek dict **return karo** jisme `bars` aur `check` ho.

**`bars`** mein history ke har field ka **bar** hai: is field ke liye dekha gaya sabse chhota `sure` jiske liye is field ki **utne ya usse zyada `sure`** wali entries

1. ginti mein kam se kam `least` hain, aur
2. unme se har 1000 mein zyada se zyada `limit` galat hain. Theek `limit` chalega.

Field ka koi `sure` ye na kar paaye to bar `None` hai.

**`check`** mein har paper ke liye, uski `id` se, jaanchne wale fields hain, alphabetical order mein. Field tab jaanchna hai jab

- uski value `None` hai, chahe model kitna bhi pakka ho, ya
- uska bar `None` hai, ya uski history hai hi nahi, ya
- uska `sure` uske bar se neeche hai.
