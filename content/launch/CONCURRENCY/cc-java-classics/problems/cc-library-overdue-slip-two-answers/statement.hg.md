Class `Slips` mein **`static CompletableFuture<String> slip(CompletableFuture<Integer> days, CompletableFuture<Integer> category, Desk desk)` likho**. `days` batata hai kitaab kitne **din** pehle di gayi, aur `category` (`1` se `5`) uski category. Jawab kisi bhi order mein aate hain. Call ke waqt dono futures done nahi hote. Turant ek future lautao jisme baad mein overdue slip ka text aayega.

`desk` ke chaar steps hain. Har ek theek ek baar call hona chahiye:

- `int late(int days)` jaise hi `days` pata chale,
- `int perDay(int category)` jaise hi `category` pata chale,
- `int fine(int lateDays, int perDay)` jaise hi upar ke dono result ban jaayen,
- `String print(int fine)` `fine` ke turant baad; uska text aapke future ka result hai.

`slip` ke andar `join`, `get` aur `getNow` mana hain. Class ke aas paas ka program likha hua hai: wo dono futures khud, diye gaye order mein, complete karta hai aur har ek ke baad dikhata hai ki kaunse steps chale.
