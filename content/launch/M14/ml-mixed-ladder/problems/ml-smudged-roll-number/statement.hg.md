Har digit ke chances aur ek weighted checksum rule se dhundhla roll number padho.

**`read_roll(chance, weight, m, r)` likho.** `chance` `(n, 10)`: `chance[i][d]` jagah `i` par digit `d` (0 se 9) ka chance hai; jagahein independent hain, to number ka chance unka product. `weight` `(n,)`: har diya gaya roll number $d_1 d_2 \ldots d_n$ ye maanta hai:

$$(w_1 d_1 + w_2 d_2 + \ldots + w_n d_n) \bmod m = r$$

Number **possible** hai jab rule maane aur chance 0 se upar ho. Wo 0 se shuru ho sakta hai aur hamesha `n` digits ka hai.

**Teen cheezein return karo:**

1. **sabse mumkin possible number** ke `n` digits;
2. uske chance ka natural log;
3. hum kitne **sure** hain: uska chance / **saare** possible numbers ke chances ka jod.

`0.000000001` se kam farak wale log chances barabar; tab chhota number jeetta hai. Koi possible na ho to `None` return karo. Inputs ko mat badalna.
