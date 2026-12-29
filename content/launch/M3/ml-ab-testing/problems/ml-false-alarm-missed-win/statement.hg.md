p-values aur asli sach se dono error rates aur power nikaalo.

p-value **`alpha` tak** ho to app kehta hai "it works". Har experiment ka sach ab pata hai:

- **False alarm (type I):** koi asar nahi, par app ne "it works" kaha.
- **Missed win (type II):** asli asar, par app ne nahi kaha.

Har rate sirf **apne group** ka share hai:

$$\text{type I} = \frac{\#\{\text{no effect},\ p \le \alpha\}}{\#\{\text{no effect}\}} \qquad \text{type II} = \frac{\#\{\text{real effect},\ p > \alpha\}}{\#\{\text{real effect}\}}$$

**Power** asli asaron ka wo share hai jo app ne pakde.

**`error_rates(p_values, real, alpha)` likho.** `p_values` 1-D float array hai; `real` 0 (koi asar nahi) aur 1 (asli asar) ka 1-D array.

**Type I rate, type II rate aur power, isi order me return karo.** Bina asar wala koi experiment na ho to type I `-1`; asli asar wala koi na ho to type II aur power dono `-1`.

Aas paas ka program cases padhta hai aur results print karta hai.
