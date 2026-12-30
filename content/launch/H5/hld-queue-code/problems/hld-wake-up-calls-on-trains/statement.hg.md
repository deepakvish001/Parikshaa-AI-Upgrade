**Ek class `WakeCalls` likho jo raat ki train ke passengers ki wake-up calls rakhe aur har call ko uska samay aane par de.**

Program ek `WakeCalls()` banata hai aur chaar methods call karta hai. `now` seconds me samay hai; wo kabhi peeche nahi jaata. Passenger apni seat se pehchana jaata hai, jaise `b12`, aur kisi bhi pal uski zyada se zyada ek hi booking hoti hai, chahe wo kisi bhi samay ki ho.

- `book(now, seat, at)` samay `at` ke liye call book karta hai. Seat ki booking pehle se ho to nayi booking uski jagah leti hai: purana samay ab nahi gina jaata. `at` `now` ya usse pehle ka bhi ho sakta hai; aisi call turant due hai. Kuch lautana nahi hai.
- `cancel(now, seat)` seat ki booking hatata hai aur `True` lautata hai. Seat ki abhi koi booking na ho to `False` lautao. Jo call di ja chuki hai wo ab booking nahi hai.
- `due(now, limit)` wo calls deta hai jo due hain, yaani jinka `at` `now` ke barabar ya usse pehle ka hai. Zyada se zyada `limit` seats ki list lautao aur unki bookings hatao. Sabse pehla `at` pehle aata hai. `at` barabar ho to pehle bani booking pehle; jo booking purani ki jagah aayi, wo usi pal bani maani jaati hai jab wo aayi, chahe `at` pehle jaisa hi ho. `limit` se zyada calls agle `due` ke liye booked rehti hain. Kuch due na ho to khaali list lautao.
- `wait(now)` worker ko batata hai ki wo kitni der so sakta hai: `now` se sabse pehle booked `at` tak ke seconds. Koi call pehle se due ho to 0 lautao, aur koi bhi booking na ho to `None`. Ye kuch nahi badalta.

Call ya cancel ke baad seat phir book kar sakti hai.

**Java, C++ aur JavaScript me.**

- Java me `wait` ka naam `waitTime` hai, kyunki Java ke har object me pehle se `wait` naam ka method hota hai.
- `None` ki jagah Java aur JavaScript me `null` lautao aur C++ me `nullopt`.
