**Ek class `Worker` likho jo messages ke log se hostel mess ke coupon balance rakhe, is tarah ki har message ka asar theek ek baar ho, chahe worker kisi bhi bure pal par crash ho jaaye.**

Program `Worker(log, store)` banata hai aur `run()` call karta hai, jise log ke ant tak saare messages nipta kar lautna hai. Crash me program worker ko uski poori yaaddasht ke saath phenk deta hai, naya `Worker(log, store)` banata hai aur `run()` phir call karta hai. Sirf store bachta hai.

- `log.read(offset)` us `offset` ka message lautata hai (pehla 0 hai), ya aakhri ke baad `None`. Message `(desk, number, "add", student, n)` ya `(desk, number, "give", giver, taker, n)` hota hai.
- `store.load(name)` wo integer lautata hai jo `name` par saved hai, aur kuch na ho to 0.
- `store.save(changes)` zyada se zyada 4 naamon ka dict leta hai, unki nayi integer values ke saath. Wo sabko ek saath save karta hai ya, crash me, kisi ko nahi.

Message ke niyam:

- **Repeat:** har desk apne messages ko 1, 2, 3 aur aise hi aage number deta hai, par kisi message ko log me dobara bhi likh sakta hai. Jis message ka number us desk ke ab tak nipte hue sabse bade number se bada nahi hai, wo kuch nahi badalta.
- **`add`** student ka balance `n` badhata hai.
- **`give`** `n` coupons giver se taker ko deta hai. Agar giver ke paas `n` se kam hain, to koi balance nahi badalta aur message refused gina jaata hai; wo phir bhi nipta hua maana jaata hai.

Har balance student ke naam par save karo aur refused messages ki ginti `#refused` par. Tumhare baaki saare naam `#` se shuru hone chahiye.

**Java, C++ aur JavaScript me.**

- Message ek object hai jisme `desk`, `number`, `kind` aur `n` hain. `kind` `"add"` ho to usme `student` hai; `"give"` ho to `giver` aur `taker`. Jo field usme nahi hai, wo Java me `null` aur C++ me `""` hai.
- Aakhri message ke baad `log.read` Java aur JavaScript me `null` lautata hai aur C++ me `nullopt`.
- `store.save` Java me `Map<String, Integer>` leta hai, C++ me `map<string, int>` aur JavaScript me `{ asha: 6, ravi: 4 }` jaisa object.
- C++: `Log& log` ko reference ki tarah rakho, jaise constructor ko milta hai. Copy ek alag object hoga.
