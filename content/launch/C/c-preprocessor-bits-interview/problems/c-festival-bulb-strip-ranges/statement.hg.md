`0` se `n - 1` number wale `n` bulbs ke **do functions likho**, shuru mein sab off. `uint32_t` ke array mein **har bulb ka ek bit** hai: bulb `i` word `i / 32` ka bit `i % 32` hai.

- `void apply(uint32_t *w, char op, int l, int r)` bulbs `l` se `r` (dono shamil) badalta hai: `S` unhe on karta hai, `C` off karta hai, `T` har ek ko palat deta hai.
- `int is_on(const uint32_t *w, int i)` bulb `i` on ho to `1` return karta hai, warna `0`.

Inke aas paas ka program likha hua hai. Wo `is_on` ka har jawab print karta hai, aur ant mein on bulbs ki ginti, jo tumhare array se hoti hai. Lambe ranges bahut saare ho sakte hain, isliye socho ki ek command kitna kaam karti hai.
