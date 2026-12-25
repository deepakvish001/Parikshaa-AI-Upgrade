Ek badi library mein `k` issue desks hain. Har desk apni kitaabein dene ka log khud likhti hai. Shaam ko librarian ko ek hi log chahiye, aur log poochhte hain "entry number `p` kya hai?".

**Function `day_log(logs)` likho.** `logs` `k` DataFrames ki list hai, desk 1 ka log pehle. Har ek mein columns `book_id`, `member` hain, aur har ek ka apna index `0` se shuru hota hai. Jis desk ne kuch nahi diya uska frame khaali hai.

Ek DataFrame return karo jisme columns `desk`, `book_id`, `member` hain: desk 1 ki saari rows unke order mein, phir desk 2 ki, aur aage. `desk` desk ka number hai, `1` se `k` tak. Result ka index `0, 1, 2, ...` hona chahiye, koi number repeat nahi.

Program pehle rows ki ginti print karta hai, phir har poochhe gaye `p` ke liye wo row ya rows jinka index `p` hai, har ek `desk book_id member` ki tarah.
