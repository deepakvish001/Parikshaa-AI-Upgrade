Aise ticket windows chalao jo paisa **ek hi cash box** me daalte hain, yaani global variable `cash`. Ticket ka daam global variable `fare` hai, aur wo kabhi bhi badal sakta hai.

**`open_window()` aur `close_day()` likho.**

- `open_window()` ek function `sell(count)` return karta hai. Har window **apni** biki hui tickets ki ginti yaad rakhti hai, jo `0` se shuru hoti hai. Positive `count` ticket bechta hai aur negative wapas leta hai. Paisa `count * fare` hai, is waqt ke fare se, aur `cash` me judta hai. `sell` window ki nayi ginti return karta hai. Agar ginti `0` se neeche jaati, to kuch nahi badalta aur `None` return hota hai.
- `close_day()` `cash` ka paisa return karta hai aur `cash` ko `0` kar deta hai. Windows apni ginti rakhti hain.

Zyada fare par refund ke baad `cash` negative ho sakta hai. Tumhare functions ke aas paas ka program `cash` khud padhta hai.
