`q` forecasts me se har ek ke liye tree ke wo **camp zones** gino jinme paani wala koi cavern nahi hai.

- `n` caverns hain. `i = 2, ..., n` ke liye ek passage cavern `i` ko cavern `p_i` se jodta hai, to wo ek tree banate hain.
- Camp zone caverns ka aisa set hai jisme cavern `1` ho (jahan se survey team andar aati hai) aur jo connected ho: set ke kisi bhi do caverns ke beech set se bahar nikle bina chal sakte ho.
- Har forecast `k` alag caverns batata hai jinme paani bhar jaayega. Forecasts ek doosre par asar nahi daalte.

**Har forecast ke liye bina paani wale cavern ke camp zones gino.** Ginti bahut badi hai, isliye har ek ko modulo `1009` do (`1009` se divide karne par bacha remainder).

`campZones(n, up, floods)` likho (Python aur C me: `camp_zones`) jo `q` jawab de.
