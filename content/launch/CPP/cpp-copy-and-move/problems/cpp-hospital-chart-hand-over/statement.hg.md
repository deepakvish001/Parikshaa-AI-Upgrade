Ek hospital patient charts ko desks ke beech bhejta hai. Chart ki **photocopy** ho sakti hai (dono desks ke paas apna) ya use **hand over** kiya ja sakta hai (readings chali jaati hain, purana chart khali reh jaata hai).

Class `Stamp` likhi hui hai. Wo ward number rakhti hai, `stamp.ward`. `Stamp` copy hone par `stamp copied` print hota hai. `Stamp` move hone par `stamp moved` print hota hai aur purane mein ward `0` reh jaata hai.

**Class `Chart` aur function `handOver` likho:**
- `Chart` mein member `Stamp stamp` hai. `Chart(int ward, int len, int start)` ward stamp karta hai aur `new int[len]` se `len` readings `start`, `start+1`, ... banata hai.
- Copy constructor apni readings banata hai, stamp copy karta hai, phir `chart copied W` print karta hai.
- Move constructor readings **bina copy kiye** le leta hai, stamp move karta hai, phir `chart moved W` print karta hai. Purane chart ka `len` `0` hota hai aur readings nahi rehti.
- `W` **naye** chart par laga ward hai.
- `int size() const`, `int get(int p) const`, `void set(int p, int v)`, aur destructor.
- `Chart* handOver(Chart& c)` ek `new Chart` return karta hai jo `c` se sab kuch le leta hai.
