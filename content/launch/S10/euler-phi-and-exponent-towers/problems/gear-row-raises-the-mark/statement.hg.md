Mark ko power gears ki row se guzaro, jabki gears badalte rehte hain.

Dial par marks `0` se `m - 1` hain, aur `n` gears ki row hai. Gear `i` ka number `e_i` hai. Gear `i` se guzarne par mark `v` ban jaata hai `v^{e_i}` modulo `m`. Kisi bhi number ki power `0`, `0^0` bhi, modulo se pehle `1` hai.

Jobs:

- `1 i e`: gear `i` ka number ab `e` hai;
- `2 l r x`: mark `x` se shuru karke gears `l, l + 1, ..., r` se isi kram me guzro.

**Har type 2 job ke liye aakhri mark batao.** Type 2 job koi gear nahi badalta.

Function `runGears(m, gears, jobs)` likho (Python aur C me: `run_gears`) jo type 2 jobs ke jawab kram me lautaye.
