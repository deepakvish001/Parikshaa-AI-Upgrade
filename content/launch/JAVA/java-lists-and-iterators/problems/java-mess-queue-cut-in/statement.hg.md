Hostel mess par students line mein khade hain. Warden line ko naamon ki list ki tarah rakhta hai.

**`MessQueue` ke teen methods likho**, jo `ArrayList<String> line` par kaam karte hain (front pehle number par hai):

- `void join(String name)`: student line ke ant mein khada hota hai.
- `void cutIn(int place, String name)`: student aise khada hota hai ki line mein uska number `place` ho, ginti `1` se. Us jagah se aage ke sab log ek kadam peeche hote hain. Agar `place` aakhri student ke ek aage se bhi bada hai, to student ant mein khada hota hai.
- `String serve()`: front wala student line chhodta hai aur uska naam return hota hai. Line khali ho to `-` return karo.

Program `q` operations padhta hai, har `serve` ka jawab print karta hai, aur ant mein line print karta hai.
