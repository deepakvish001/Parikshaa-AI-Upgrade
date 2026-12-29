`c` ek jaise practice nets ka booking system banao. **Class `Academy` likho jo neeche ke commands chalaye aur har ek ka jawab lautaye.** Starter ka `main` commands padhta hai, tumhari class call karta hai aur har jawab print karta hai. Har command ke saath uska time `t` hai; time kabhi peeche nahi jaata.

Booking ki **priority** `pr` `1` se `3` tak hoti hai (`3` sabse unchi), aur wo hamesha ek state me hoti hai: `HELD`, `PAID`, `WAITING`, `EXPIRED`, `BUMPED`, `CANCELLED`. Net tab tak bhara hai jab tak uski booking `HELD` ya `PAID` hai. Naya net sirf **held** hota hai: `h` minute me pay karna hai.

| Command | Kya karta hai | Jawab | Errors |
|---|---|---|---|
| `BOOK t id pr` | nayi booking `id`, priority `pr` | `HELD`, `HELD BUMPED x` ya `WAITING` | `ERR DUPLICATE` agar `id` pehle book ho chuka hai |
| `PAY t id` | `HELD` booking `PAID` ban jaati hai | `OK` | `ERR NO_BOOKING`, `ERR NOT_HELD` |
| `CANCEL t id` | `HELD`, `PAID` ya `WAITING` booking `CANCELLED` ban jaati hai | `OK` | `ERR NO_BOOKING`, `ERR NOT_ACTIVE` |
| `STATUS t id` | state dikhata hai | state ka shabd | `ERR NO_BOOKING` |
| `REPORT t` | saari bookings ko state ke hisaab se ginta hai | paanch numbers: held, paid, waiting, expired, bumped | |

**Nayi booking** (jo pehla niyam lage):

1. Net khaali hai: `HELD`.
2. Warna, agar kisi `HELD` booking ki priority `pr` se **kam** hai, to ek `BUMPED` hoti hai aur uska net nayi booking hold karti hai. Sabse kam priority lo; unme wo hold jo **sabse aakhir me** shuru hua; ek hi minute ho to jo event order me baad me `HELD` bana. Jawab `HELD BUMPED x` (`x` bumped booking). `PAID` booking kabhi bump nahi hoti.
3. Warna: `WAITING`.

**Refill.** Khaali hua net (hold expire, ya `HELD` ya `PAID` booking cancel) turant sabse unchi priority wali waiting booking ko milta hai; barabari me jo pehle book hui. Wo **usi pal** se `HELD` hoti hai. Bumped ya expired booking wapas nahi aati.

**Expiry.** Time `s` par shuru hold `s + h` par expire hota hai: `t ≥ s + h` wali command use expired dekhti hai. Har command se pehle `t` tak ki saari expiry **ek-ek karke, sabse pehli pehle** nipatao (barabar time: jo hold pehle held hua). Waitlist se `s + h` par held hui booking usi command se pehle khud bhi expire ho sakti hai.
