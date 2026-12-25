Raat ko track ka ek hissa marammat ke liye band hota hai. `g` gangs aur ek controller hain, har ek apne thread par. Ek raat aise chalti hai:

1. Har gang report karti hai ki wo site par pahunch gayi.
2. Jab **saari** gangs report kar dein, controller overhead power kaatta hai.
3. Power katne ke baad hi gangs kaam karti hain, apni apni raftaar se.
4. Jab **har** gang ka kaam khatam ho jaaye, controller power wapas chalu karta hai.

**Class `BlockWork` likho.** Har raat ke liye naya object banta hai.

- `BlockWork(int gangs)`
- `void gang(Runnable report, Runnable work) throws InterruptedException`: har gang thread ek baar call karta hai. Ye turant `report.run()` chalata hai, power katne ka intezaar karta hai, phir `work.run()` chalata hai.
- `void controller(Runnable cut, Runnable restore) throws InterruptedException`: controller thread ek baar call karta hai. Ye upar bataye samay par `cut.run()` aur baad mein `restore.run()` chalata hai.

Kisi gang ka kaam `RuntimeException` phenk kar fail ho sakta hai. Wo gang phir bhi khatam gini jaati hai, aur exception `gang` ke caller tak pahunchna chahiye. Threads kisi bhi order mein aa sakte hain. Agar wo atke reh jaayein to program `STUCK` print karta hai.
