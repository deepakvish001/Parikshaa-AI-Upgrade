Hostel extra roti ka register rakhta hai. Har entry ek label par hoti hai: room number jaise `12`, ya shabd jaise `guest`, ya aage zero wala code jaise `007`.

- `add label x` us label mein `x` rotiyan jodta hai. Label list mein na ho to `x` ke saath list hota hai.
- `del label` listed label ko hata deta hai. Baad mein dobara add ho to naya maana jaata hai.

**`readRegister(ops)` likho.** `ops` ek array hai jaise `[["add", "12", 2], ["del", "guest"]]`. Ye har listed label ke liye `label:total` strings ka array return karta hai, usi order mein jisme JavaScript object apni keys deta hai:

1. pehle wo labels jo normal tareeke se likhe whole numbers hain (`0`, `7`, `120`, par `007` nahi), chhote se bade,
2. phir baaki saare labels, list hone ke order mein.

Listed label mein jodne se uski jagah nahi badalti.
