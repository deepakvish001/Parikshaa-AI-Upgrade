**Har type `3` order ke liye wo sabse bada whole number batao jo `l` se `r` ke har signal `i` ke `c_i + d` ko divide kare.** `n` signals hain, signal `i` ka cycle `c_i` second.

Pehle cycles `k` lambai me dohrate hain: sirf `c_1` se `c_k` diye hain, aur `i > k` ke liye `c_i = c_{i-k}`; list bahar ka code banata hai.

`q` orders:

- `1 l r x`: `l` se `r` me `x` se lamba har cycle `x` ho jaata hai.
- `2 p c`: signal `p` ka cycle `c` ho jaata hai.
- `3 l r d`: sawaal. `d` jodna sirf socha jaata hai: koi cycle nahi badalta.

Ye number sabse bada **tick** hai jisse group ek ghadi se chale.

`commonTicks(n, cycle, orders)` likho (Python aur C me: `common_ticks`) jo jawab kram se lautaye.
