Ek loan desk har borrower ka **trade** jaanta hai: darzi, chai ki dukaan, aur aise hi, jo ek whole number mein likha hai. Tree aise naam ko theek se use nahi kar paata, isliye desk use ek number mein badalta hai: us trade mein chhoote hue loans ka hissa, **jitna desk ko loan dete waqt pata tha**.

Ek din ke saare loans subah diye jaate hain. Wo chhoote ya nahi, ye register mein us din ke khatam hone ke baad hi likha jaata hai. To trade $k$ ka jo loan din $d$ par diya gaya, uske liye $C$ us subah register mein pehle se likhe trade $k$ ke loans ki ginti hai, aur $S$ unmein se kitne chhoote. Loan ka code ye hai

$$\text{code} = \frac{S + a \cdot p}{C + a}$$

Yahan $p$ chhoote loans ka aam hissa hai (`prior`) aur $a$ batata hai ki ye bharosa kitne loans ke barabar hai. **Naye loans** register ke aakhri din ke baad diye jaate hain, isliye wo usmein likha har loan use kar sakte hain.

Starter ka program isi ke liye likha gaya tha aur bina error ke chalta hai. Par uske codes par train hua model purane loans par lagbhag perfect dikhta hai aur naye loans par kamzor hai. Sabse zyada dikkat kam milne wale trades mein hai.

**`trade_codes(trade, day, y, prior, a, new_trade)` mein galti dhoondho aur theek karo.** `trade`, `day` aur `y` barabar lambai ke 1-D whole-number arrays hain, kisi khaas kram mein nahi; `y` chhoote loan ke liye 1 aur chukaye loan ke liye 0 hai. `new_trade` mein naye loans ke trades hain, kuch shayad kabhi dekhe na gaye hon. Do float arrays return karo: purane loans ke codes, diye gaye kram mein, aur naye loans ke codes. Inputs ko mat badalna.
