**Ek class `Balancer` likho jo har school bus ke tracker ko circle par ek server de, par kisi server ko uske barabar hisse se upar bus na de.**

Circle me positions `0` se `size - 1` tak hain; `size - 1` ke baad `0` aata hai. Program me `spot(text, size)` hai: wo `h = 0` se shuru karta hai, aur har character `c` ke liye, left se right, `h = (h + ord(c)) ** 3 % size` karta hai. Python ka `hash()` kabhi use mat karo. Har chalu server ke `points` points hain: `mor` `1#mor`, `2#mor` aur aage aise hi texts ki positions par khada hai.

**Bus ko jagah dena.** `K` connected buses ki ginti hai, is bus ko milakar, aur `N` chalu servers ki ginti. Cap `(100 + extra) * K / (100 * N)` hai, upar ke poore number tak round kiya hua. `spot(bus, size)` se circle par aage badho; theek wahin pada point sabse pehle milta hai. Ek position ke points apne servers ke alphabetical order me milte hain. Jo pehla server mile jiske paas cap se kam buses hain, wahi bus leta hai. Aisa server hamesha hota hai.

Jise jagah mil gayi wo bus wahin rehti hai, chahe uska server baad ke cap se upar ho.

Program `Balancer(size, points, extra)` banata hai, jisme koi server nahi hota, aur ye call karta hai:

- `up(name)`: server khaali chalu hota hai. Koi bus nahi hilti.
- `connect(bus)`: bus ko jagah do aur uska server lautao. Wo pehle se connected ho to sirf uska server lautao.
- `close(bus)`: bus chali jaati hai aur uski jagah khaali ho jaati hai. Bus connected na ho to kuch mat karo.
- `down(name)`: server jaata hai, aur uski saari buses ek saath disconnect hoti hain. Phir unhe ek ek karke usi niyam se dobara jagah do, isliye `K` har baar 1 badhta hai. Jise sabse pehle jagah mili thi wo bus pehle jaati hai; dobara rakhi gayi bus abhi rakhi hui maani jaati hai. Tuples `(bus, new server)` ki list isi kram me lautao.

**Java, C++ aur JavaScript me.**

- Java aur C++: `down` `Move` ki list lautata hai, jiske `bus` aur `server` wahi hain jo tuple `(bus, new server)` me hain.
- JavaScript: `down` ek array lautata hai, jiska har item array `[bus, server]` hai.
- `ord(c)` character ka code hai: Java aur C++ me khud `char` number ki tarah, JavaScript me `c.charCodeAt(0)`.
