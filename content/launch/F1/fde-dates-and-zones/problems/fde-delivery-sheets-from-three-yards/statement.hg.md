Tay karo ki sheet ki dates mein din pehle likha hai ya mahina pehle, aur unhe padho.

Ek crane rental company ko teen deshon ke yards se delivery sheets milti hain. Yard dates kaise likhta hai ye koi nahi bata pata, aur pichhle hafte ek crane galat din nikal gayi.

**Ek sheet ki saari dates ka kram ek hi hota hai:** din pehle (`17/4/2026`) ya mahina pehle (`4/17/2026`). Koi kram **mumkin** hai agar usse sheet ki har date calendar mein ho aur koi bhi `sent_on`, yaani sheet bhejne ke din, ke baad na ho.

**`read_column(sent_on, cells)` likho.** Cell `3/4/2026` ya `03/04/2026` jaisa text hai, ya khaali ho to `None`.

**Ek dict return karo jisme `order` aur `dates` hon:**

- sirf ek kram mumkin hai: `order` hai `"day first"` ya `"month first"`;
- dono mumkin hain aur poori sheet ki wahi dates dete hain: `"same"`;
- dono mumkin hain aur alag dates dete hain: `"ask the yard"`, aur `dates` hai `[]`;
- koi bhi mumkin nahi: `"broken"`, aur `dates` hai `[]`.

Pehle do haalaton mein `dates` mein har cell `YYYY-MM-DD` mein hota hai, khaali cell ke liye `None`.
