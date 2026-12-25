Library counter par `n` slots hain. Slot `i` mein book number aur shelf par uski copies ki ginti hai. Students ek ke baad ek number se kitaab maangte hain.

**Do functions likho.**

- `int *find_copies(const int *ids, int *copies, int n, int id)` us **pehle** slot ki copies count ka pointer return karta hai jiska book number `id` hai. Kisi slot mein na ho to `NULL` return karta hai.
- `int lend(int *count)` agar `count` `NULL` hai to `-1` return karta hai. Agar `*count` `0` hai to `0` return karta hai aur kuch nahi badalta. Warna ek copy kam karta hai aur `1` return karta hai.

Likha hua `main` har request par inhe call karke jawab print karta hai.
