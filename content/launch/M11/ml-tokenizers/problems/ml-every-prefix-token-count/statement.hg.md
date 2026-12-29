**Merge table** (BPE) wale tokenizer ke liye har letter ke baad **ab tak ke poore text** ke tokens gino.

Text whole numbers ki row hai, har letter ka ek **symbol**. Rule number $r$ (uska **rank**, 0 se) `left[r]` ke baad `right[r]` ko ek naye symbol, `base + r`, me badalta hai. Text encode karne ke liye:

1. Row ke saare padosi pairs me se table me sabse kam rank wala dhoondo.
2. Wo jahan jahan hai, baayein se daayein jodo; jo jagahen overlap karti hain dono nahi judti.
3. Tab tak dohrao jab tak koi padosi pair table me na ho. Bache symbols tokens hain.

Text $x_1 \dots x_n$ ho to answer hai

$$c_i = \text{number of tokens of } x_1 \dots x_i, \quad i = 1, \dots, n$$

Dhyan do: ek aur letter khatam lagne wale tokens ko badal sakta hai. `b c` ka rank 0 aur `a b` ka rank 1 ho, to text `a b` ek token `ab` hai, par `a b c` `a` aur `bc` hai. Ginti gir bhi sakti hai.

**Table ka vaada.** Har rule kaam ka hai: naye symbol `base + r` ko plain symbols me likho, us spelling ko poori table se encode karo, to theek ek token `base + r` milta hai. (Asli text se usme khade pairs jodkar seekhi har table me ye gun hota hai.) Koi spelling 16 symbols se lambi nahi.

**`meter_readings(text, left, right, base)` likho.** `text` `(n,)` shape ka 1-D `int64` array hai, symbols 0 se `base - 1`; `left` aur `right` `(m,)` shape ke 1-D `int64` arrays, aur `m` 0 bhi ho sakta hai. **$n$ counts return karo**, `(n,)` shape ke 1-D integer array me. Har prefix ko alag encode karna bahut slow hai.
