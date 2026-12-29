Hostel rooms ki table me bijli ka bill aur baaki rakam jodo.

`df` me columns `room`, `units` aur `paid` hain. Ek unit `rate` rupaye ka hai, aur har room `fixed` rupaye ka meter charge bhi deta hai.

**Function `add_dues(df, rate, fixed)` likho.** **Wo table return karta hai** jisme do aur columns hain, isi order me:

- `bill` = units × `rate` + `fixed`;
- `due` = bill ka wo hissa jo abhi tak nahi bhara. Jis room ne poora bill ya zyada bhara, uska `due` 0 hai.

Rows usi order me rehti hain. **`df` ko khud mat badlo**: tumhare function ke baad program uske columns check karta hai.
