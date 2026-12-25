Ek cricket academy ke paas `c` ek jaise practice nets hain. Player **priority** `pr` ke saath net book karta hai, `1` se `3` tak (`3` sabse unchi). Booking ko mila net pehle sirf **held** hota hai: player `h` minute ke andar pay kare, warna hold expire ho jaata hai.

**Class `Academy` likho jo neeche ke commands chalaye aur har ek ka jawab lautaye.** Starter ka `main` commands padhta hai, tumhari class call karta hai aur har jawab print karta hai. Har command ke saath uska time `t` hai; time kabhi peeche nahi jaata.

Booking hamesha inme se ek state me hoti hai: `HELD`, `PAID`, `WAITING`, `EXPIRED`, `BUMPED`, `CANCELLED`. Net tab tak bhara hai jab tak uski booking `HELD` ya `PAID` hai.

| Command | Kya karta hai | Jawab | Errors |
|---|---|---|---|
| `BOOK t id pr` | nayi booking `id`, priority `pr` | `HELD`, `HELD BUMPED x` ya `WAITING` | `ERR DUPLICATE` agar `id` pehle book ho chuka hai |
| `PAY t id` | `HELD` booking `PAID` ban jaati hai | `OK` | `ERR NO_BOOKING`, `ERR NOT_HELD` |
| `CANCEL t id` | `HELD`, `PAID` ya `WAITING` booking `CANCELLED` ban jaati hai | `OK` | `ERR NO_BOOKING`, `ERR NOT_ACTIVE` |
| `STATUS t id` | state dikhata hai | state ka shabd | `ERR NO_BOOKING` |
| `REPORT t` | saari bookings ko state ke hisaab se ginta hai | paanch numbers: held, paid, waiting, expired, bumped | |

**Nayi booking ko net kaise milta hai** (jo pehla niyam lage):

1. Koi net khaali hai to booking held: `HELD`.
2. Warna, agar kisi `HELD` booking ki priority `pr` se **kam** hai, to unme se ek bump hoti hai: wo `BUMPED` ban jaati hai aur uska net nayi booking hold karti hai. Sabse kam priority lo; unme wo hold jo **sabse aakhir me** shuru hua; agar hold ek hi minute me shuru hue, to wo jo events ke order me baad me `HELD` bana. Jawab `HELD BUMPED x`, jahan `x` bumped booking hai. `PAID` booking kabhi bump nahi hoti.
3. Warna booking waitlist me jaati hai: `WAITING`.

**Net dobara kaise bharta hai.** Jab koi net khaali hota hai (hold expire ho, ya `HELD` ya `PAID` booking cancel ho), wo turant sabse unchi priority wali waiting booking ko milta hai; barabari me jo pehle book hui. Wo booking **usi pal** se `HELD` hoti hai. Bumped ya expired booking kabhi wapas nahi aati.

**Expiry.** Time `s` par shuru hua hold time `s + h` par expire hota hai: `t ≥ s + h` wali command use expired hi dekhti hai. Har command se pehle `t` tak ki saari expiry **ek-ek karke, sabse pehli wali pehle** nipatao (barabar time par: jo hold pehle held hua). Waitlist se `s + h` par held hui booking usi command se pehle khud bhi expire ho sakti hai.
