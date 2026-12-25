Ek clock tower me `m` marks wala dial hai, `0` se `m - 1`, aur `n` gears ki ek line hai. Gear `i` ke paas number `e_i` hai. Jab sui gear `i` se guzarti hai, to mark `v` badal kar `v^{e_i}` modulo `m` ho jaata hai. Yahan kisi bhi number ki power `0`, `0^0` bhi, modulo se pehle `1` hoti hai.

Tower ka rakhwala do tarah ke kaam karta hai:

- type `1 i e`: gear `i` badlo, ab uska number `e` hai;
- type `2 l r x`: sui ko mark `x` par rakho aur use gears `l, l + 1, ..., r` se isi kram me nikaalo.

**Har type 2 kaam ke liye batao ki sui kis mark par rukti hai.** Type 2 kaam kisi gear ko nahi badalta.

Function `runGears(m, gears, jobs)` likho (Python aur C me: `run_gears`) jo type 2 kaamon ke jawab kram se lautaye.
