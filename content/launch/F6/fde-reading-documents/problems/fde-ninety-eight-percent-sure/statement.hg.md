Ek customs broker ka program kaagazon se fields padhta hai, aur model har value ke saath batata hai ki wo kitna pakka hai, 0 se 100 tak. Maalik ne tay kiya: "Jo 90 se upar ho wo bina dekhe port jaaye." Ek hafte mein pata chala ki har field ke liye is number ka matlab alag hai. 96 wale tariff codes aksar galat the. 70 wale invoice numbers hamesha sahi the, aur teen clerks unhe bekaar mein jaanch rahe the.

Clerks ne jo jaancha wo rakha hua hai. `history` `{"field", "sure", "right"}` ki list hai: field, model kitna pakka tha, aur uski value sahi thi ya nahi.

**`plan_review(history, papers, limit, least)` likho.** Aisa dict return karo jisme `bars` aur `check` ho.

**`bars`** mein history ke har field ka **bar** hai: is field ke liye dekha gaya sabse chhota `sure` jiske liye is field ki **utne ya usse zyada `sure`** wali entries

- ginti mein kam se kam `least` hain, aur
- unme se har 1000 mein zyada se zyada `limit` galat hain. Theek `limit` chalega.

Field ka koi `sure` ye na kar paaye to bar `None` hai.

**`check`** mein har paper ke liye, uski `id` se, wo fields hain jo insaan ko jaanchne hain, alphabetical order mein. `papers` `{"id", "fields"}` ki list hai, aur `fields` har field ke liye `{"value", "sure"}` deta hai. Field tab jaanchna hai jab

- uski value `None` hai, chahe model kitna bhi pakka ho ki wahan kuch nahi, ya
- uska bar `None` hai, ya uski history hai hi nahi, ya
- uska `sure` uske bar se neeche hai.
