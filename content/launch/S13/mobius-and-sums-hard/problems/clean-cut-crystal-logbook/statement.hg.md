**Kitne alag logs ho sakte hain, modulo `1000000007`, batao.** Shuru me `n` gram ka crystal hai.

- Setting `i` whole number hai, kam se kam `2`. Wo **clean** hai agar `1` se bada koi square use divide na kare: `2`, `3`, `6`, `10` clean; `4`, `12`, `18` nahi.
- `m` gram ke crystal par koi bhi clean `i ≤ m` le sakte ho. Wo `⌊m / i⌋` gram ke `i` barabar pieces me kat-ta hai, baaki dust. Ek piece rakho, use dobara kaat sakte ho.
- Kabhi bhi ruk sakte ho, pehle cut se pehle bhi.

**Log** use ki settings ki order me list hai. Khaali log bhi gina jaata hai, aur lists alag to logs alag.

`countLogs(n)` likho (Python aur C me: `count_logs`) jo ye number lautaye.
