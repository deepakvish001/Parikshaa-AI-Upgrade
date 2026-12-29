Do players wale marble game ko alpha-beta pruning se search karo, aur gino ki kitne khatam games dekhe gaye.

**`careful_search(cells, start, m, greedy)` likho.** `cells` toffees ki integer array `(R, C)` hai, `start` (row, column) pair, 0 se gina.

**Game.** Ek hi shared marble `start` par hai. Kabir pehle chalta hai, phir baari-baari. Move marble ko upar, daayein, neeche ya baayein kisi aise cell mein le jaata hai jo is game mein use nahi hua (start used gina jaata hai); chalne wale ko us cell ke toffees milte hain (negative ho to dene padte hain). Game `m` moves ke baad khatam, ya marble hil na sake to pehle. **Lead** Kabir ke toffees minus Neha ke hai. Kabir bada chahta hai, Neha chhota.

**Search.** Har position ko `low` aur `high` milta hai; pehli ka $low = -\infty$, $high = +\infty$.

- Khatam game par lead padho; ye position **dekhi gayi**.
- Warna moves order mein try karo; har child ko abhi ka `low` aur `high` milta hai. Move lead lekar lautay to Kabir `low` ko usse badhata hai (agar bada ho), ya Neha `high` ko ghatati hai (agar chhota ho).
- Jaise hi `low ≥ high` ho, bache moves **skip** karo. Mili hui best lead upar jaati hai.

Move order: `greedy` 0 par upar, daayein, neeche, baayein. `greedy` 1 par **sabse zyada toffees** wala cell pehle; barabar cells wahi order rakhte hain.

**Dono ke best khelne par lead, aur dekhe gaye khatam games ki ginti return karo.**
