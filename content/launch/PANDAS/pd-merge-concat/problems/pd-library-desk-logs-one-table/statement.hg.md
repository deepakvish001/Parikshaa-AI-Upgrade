Library ke `k` desk logs ko ek DataFrame me jodo aur har row me desk ka number lagao.

**Function `day_log(logs)` likho.** `logs` `k` DataFrames ki list hai, desk 1 ka log pehle.

- Har frame me columns `book_id`, `member` hain, aur uska apna index `0` se shuru hota hai.
- Jis desk ne kuch nahi diya uska frame khaali hai.

**Ek DataFrame return karo** jisme columns `desk`, `book_id`, `member` hain: desk 1 ki saari rows unke order me, phir desk 2 ki, aur aage. `desk` desk ka number hai, `1` se `k` tak. Result ka index `0, 1, 2, ...` hona chahiye, koi number repeat nahi.

Program pehle rows ki ginti print karta hai, phir har poochhe gaye `p` ke liye wo row ya rows jinka index `p` hai, har ek `desk book_id member` ki tarah.
