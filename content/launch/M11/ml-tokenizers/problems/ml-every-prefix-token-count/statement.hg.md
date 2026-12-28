Ek sorting office mein telegram ka paisa **tokens** se lagta hai, yaani un tukdon se jo language model padhta hai. Desk par laga meter type karte waqt hi daam dikhaye: har letter ke baad, **ab tak ke poore text** ke tokens ki ginti.

Text whole numbers ki ek row hai, har letter ka ek **symbol**. **Merge table** padosiyon ko jodti hai: rule number $r$ (uski **rank**, 0 se) `left[r]` aur uske turant baad `right[r]` ko ek naye symbol `base + r` mein badalta hai. Text encode karne ka tareeka:

1. Row ke saare padosi pairs mein wo dhoondho jiski table mein rank sabse kam hai.
2. Wo jahan jahan hai, left se right har jagah jodo; ek doosre par chadhi jagahen dono nahi judti.
3. Dohrao jab tak koi padosi pair table mein na bache. Bache hue symbols hi tokens hain.

Text $x_1 \dots x_n$ ho to meter ko ye dikhana hai

$$c_i = \text{number of tokens of } x_1 \dots x_i, \quad i = 1, \dots, n$$

Dhyan do: ek aur letter un tokens ko bhi badal sakta hai jo pakke lag rahe the. `b c` ki rank 0 aur `a b` ki rank 1 ho, to text `a b` ek hi token `ab` hai, par `a b c` ban jaata hai `a` aur `bc`. Ginti ghat bhi sakti hai.

**Table ke baare mein vaada.** Har rule kaam ka hai: naye symbol `base + r` ko saade symbols mein kholo, us spelling ko poori table se encode karo, to theek ek token `base + r` milta hai. (Asli text mein khade pairs ko jodkar seekhi hui har table mein ye baat hoti hai.) Koi spelling 16 symbols se lambi nahi hai.

**`meter_readings(text, left, right, base)` likho.** `text` 1-D `int64` array hai, shape `(n,)`, symbols 0 se `base - 1` tak; `left` aur `right` 1-D `int64` arrays hain, shape `(m,)`, aur `m` 0 bhi ho sakta hai. $n$ gintiyan 1-D integer array ki tarah return karo, shape `(n,)`. Text ki har shuruaat ko alag se encode karna bahut dheema hai.
