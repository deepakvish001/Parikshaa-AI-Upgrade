Ek crane rental company ko India, Dubai aur Singapore ke har yard se ek delivery sheet milti hai. Har sheet ek hi program likhta hai, isliye **ek sheet ki saari dates ka kram ek hi hota hai**: din pehle (`17/4/2026`) ya mahina pehle (`4/17/2026`). Kaunsa, ye koi nahi bata pata. Pichhle hafte ek crane 3 April ki jagah 4 March ko nikal gayi.

Tumhe ek baat aur pata hai: delivery hone ke baad likhi jaati hai, isliye koi date `sent_on`, yaani sheet bhejne ke din, ke baad ki nahi hoti.

Koi kram **mumkin** hai agar usse sheet ki har date calendar mein ho aur koi bhi `sent_on` ke baad na ho.

**`read_column(sent_on, cells)` likho.** Cell `3/4/2026` ya `03/04/2026` jaisa text hai, ya khaali cell ke liye `None`. Ek dict return karo jisme `order` aur `dates` hon:

- sirf ek kram mumkin hai: `order` hai `"day first"` ya `"month first"`;
- dono mumkin hain aur poori sheet ki wahi dates dete hain: `order` hai `"same"`;
- dono mumkin hain aur alag dates dete hain: `order` hai `"ask the yard"`, aur `dates` hai `[]`;
- koi bhi mumkin nahi: `order` hai `"broken"`, aur `dates` hai `[]`.

Pehle do haalaton mein `dates` mein har cell `YYYY-MM-DD` mein hota hai, khaali cell ke liye `None`.
