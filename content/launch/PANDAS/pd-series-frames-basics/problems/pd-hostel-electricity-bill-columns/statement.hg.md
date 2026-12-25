Hostel ke har room ka apna bijli meter hai. Warden ke paas ek table hai jisme columns `room`, `units` aur `paid` hain. Ek unit `rate` rupaye ka hai, aur har room `fixed` rupaye ka meter charge bhi deta hai.

**Function `add_dues(df, rate, fixed)` likho.** Wo do aur columns wali table lautata hai, isi order mein:

- `bill` = units × `rate` + `fixed`;
- `due` = bill ka wo hissa jo abhi tak nahi bhara. Jis room ne poora bill ya zyada bhara, uska `due` 0 hai.

Rows usi order mein rehti hain. **`df` ko khud mat badlo**: tumhare function ke baad program uske columns check karta hai.
