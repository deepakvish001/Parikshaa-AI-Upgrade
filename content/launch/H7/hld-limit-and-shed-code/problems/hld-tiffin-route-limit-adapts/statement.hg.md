**Ek class `Limiter` likho jo tay kare ki tiffin app ki route server par ek samay me kitni calls open reh sakti hain: jawab jaldi aayein to zyada, der se aayein to kam.**

Program ek `Limiter(low, high, target, keep)` banata hai aur ye methods call karta hai:

- `start()`: ek call jaana chahti hai. Call apne start se apne jawab tak **open** hoti hai. Open calls `limit` se kam hon, to ise open karo aur ek **token** lautao: koi bhi value jo true maani jaaye. Warna `False` lautao.
- `done(token, took)`: ek open call ka jawab aaya hai. `token` wahi hai jo `start` ne uske liye lautaya tha, aur `took` batata hai ki kitne seconds lage. Jawab kisi bhi kram me aa sakte hain.

`limit` `low` se shuru hoti hai, aur achhe jawabon ki ginti 0 se. `done` me ye steps isi order me karo:

1. App **busy** tha agar `2 * open >= limit`, jab ye call bhi open gini jaaye. Phir ye call open nahi rehti. Ye har jawab par hota hai.
2. Agar call **aakhri cut se pehle** start hui thi, calls ke order me, to aur kuch nahi hota, chahe jawab kitna bhi dheema ho.
3. Agar `took` `target` se zyada hai, to jawab **dheema** hai, aur ye ek **cut** hai: `limit` ab `limit * keep // 100` hai, par `low` se kam nahi. `limit` pehle se `low` ho, tab bhi ise cut hi maano. Achhe jawabon ki ginti 0 ho jaati hai.
4. Warna jawab jaldi aaya. App busy tha to achhe jawabon ki ginti me 1 jodo; nahi to kuch mat badlo. Jab ginti `limit` tak pahunche, `limit` 1 badhao, par `high` se upar nahi, aur ginti har haal me 0 karo.

Cut ke baad `limit` se zyada calls open ho sakti hain. Unhe rehne do; jagah hone tak nayi calls mana hoti hain.

**Java, C++ aur JavaScript me.**

- Java aur C++: `start` ek `long` (`long long`) lautata hai. `0` ka matlab call refuse hui; koi aur number ho to call khulti hai, aur wahi number uska token hai.
- JavaScript: call refuse karni ho to `start` `false` lautata hai. Koi bhi value jo true gini jaati hai, call kholti hai, aur wahi uska token hai.
- `a // b` neeche round kiya hua bhaag hai: 0 ya usse bade poore numbers ke liye Java aur C++ me `a / b`, JavaScript me `Math.floor(a / b)`.
