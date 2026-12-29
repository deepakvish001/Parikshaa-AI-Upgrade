Ek sync run ke liye **`send_run(source, portal, mark, limit)` likho**: badle hue lots page by page padho, portal ko bhejo, aur agli run ka mark return karo.

Fasal ke hafte mein cold storage ka koi na koi lot har kuch second mein badalta hai, sync ke padhte waqt bhi. Pichhle hafte ek run do ghante chalti rahi, aur use roka gaya to kuch lots gaayab the.

- `source.clock()` storage ki ghadi hai, poore seconds mein. Is call mein time nahi lagta.
- `source.page(time, lot, limit)` zyada se zyada `limit` rows lautata hai jo position `(time, lot)` ke **baad** aati hain, `changed_at` se, phir `lot` se sorted. Har row mein `lot`, `bags` aur `changed_at` hai. Har call mein time lagta hai, aur wo list waisi dikhati hai jaisi call shuru hote waqt hai.
- `portal.put(rows)` rows ki list store karta hai.
- `mark` ek list `[time, lot]` hai, shuru mein `[0, ""]`. Runs ke beech ye JSON mein save hota hai.

List mein **har lot ki ek row** hai, uske aakhri change ke saath. Lot badalta hai to uski row ko naya `changed_at` milta hai aur wo list ke ant mein chali jaati hai, tumhare padhte waqt bhi. Kai lots ka `changed_at` ek ho sakta hai, aur wo second khatam hone tak aur bhi aa sakte hain.

Run ko ye vaade nibhane hain:

1. Pehle ghadi padho; yahi `start` hai. Wo rows bhejo jinka `changed_at` `start` se **kam** hai, aur koi nahi. `start` ya uske baad ki row agli run ki hai. Isliye run khatam hoti hai, lots kitni bhi tezi se badlein.
2. `start` se pehle ke kisi second ka koi change nahi khota: wo abhi bheja gaya, ya uska lot phir badla hai aur agli run use paayegi.
3. Koi row ek hi `changed_at` ke saath do baar nahi jaati, na is run mein, na baad ki kisi run mein.
4. Har page mein time lagta hai. Jis page mein bhejne wali rows `limit` se kam hon, wahi run ka aakhri page hai: uske baad koi page mat maango.
