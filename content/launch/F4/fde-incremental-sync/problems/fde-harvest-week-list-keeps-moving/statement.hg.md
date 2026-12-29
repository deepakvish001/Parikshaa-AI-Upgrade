Aaloo ki fasal ke waqt cold storage mein har kuch second mein koi lot badalta hai. Mandi portal wali sync badle hue lots page by page padhti hai, aur padhte padhte lots badalte rehte hain. Pichhle hafte ek run do ghante tak khatam nahi hui, kyunki naye changes utni hi tezi se aa rahe the jitni tezi se wo padh rahi thi. Deepa ne use zabardasti roka, to kuch lots gaayab the.

Ek run ke liye **`send_run(source, portal, mark, limit)` likho.** Ye agli run ke liye mark lautata hai.

- `source.clock()` storage ki ghadi hai, poore seconds mein. Is call mein time nahi lagta.
- `source.page(time, lot, limit)` zyada se zyada `limit` rows lautata hai, `changed_at` ke kram mein, aur barabar time par `lot` ke kram mein. Ye wo rows deta hai jo is kram mein position `(time, lot)` ke **baad** aati hain. Har row mein `lot`, `bags` aur `changed_at` hai. Har call mein time lagta hai, aur wo list waisi dikhati hai jaisi call shuru hote waqt hai.
- `portal.put(rows)` rows ki list store karta hai.
- `mark` ek list `[time, lot]` hai; pehli run se pehle ye `[0, ""]` hai. Runs ke beech ye JSON mein save hota hai.

List mein **har lot ki ek row** hai, uske aakhri change ke saath. Lot badalta hai to uski row ko naya `changed_at` milta hai aur wo list ke ant mein chali jaati hai, tumhare padhte waqt bhi. Ghadi poore seconds deti hai, isliye kai lots ka `changed_at` ek ho sakta hai, aur jab tak wo second khatam na ho, aur bhi aa sakte hain.

Run ko ye vaade nibhane hain:

1. Pehle ghadi padho; yahi run ka `start` hai. Run wo rows bhejti hai jinka `changed_at` `start` se **kam** hai, aur koi nahi. Jo row `start` ya uske baad ki mile wo agli run ki hai. Isliye run khatam hoti hai, lots kitni bhi tezi se badlein.
2. Run ke baad `start` se pehle ke kisi second ka koi change nahi khota: wo abhi bheja gaya, ya uska lot phir badla hai aur agli run use paayegi.
3. Koi row ek hi `changed_at` ke saath do baar nahi jaati, na is run mein, na baad ki kisi run mein.
