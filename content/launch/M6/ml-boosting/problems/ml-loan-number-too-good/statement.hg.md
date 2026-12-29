Borrower ke **trade** ki time-aware target encoding theek karo: us trade mein miss hue loans ka hissa, **jaisa loan dete waqt pata tha**.

Ek din ke saare loans subah diye jaate hain. Wo miss hue ya nahi, ye din khatam hone ke baad hi likha jaata hai. To din $d$ par diye trade $k$ ke loan ke liye $C$ us subah register mein pehle se maujood trade $k$ ke loans hain aur $S$ unme miss hue:

$$\text{code} = \frac{S + a \cdot p}{C + a}$$

$p$ missed loans ka aam hissa (`prior`) hai aur $a$ us bharose ki keemat kitne loans ke barabar. **Naye loans** aakhri din ke baad aate hain, isliye har loan use kar sakte hain.

Program bina error ke chalta hai, par uske codes par train model purane loans par lagbhag perfect aur naye par kharab hai, rare trades ke liye sabse zyada.

**`trade_codes(trade, day, y, prior, a, new_trade)` mein galti dhoondho aur theek karo.** `trade`, `day` aur `y` barabar lambai ke 1-D whole-number arrays hain, kisi khaas kram mein nahi; `y` miss hue loan ka 1, chukaye ka 0. `new_trade` naye loans ke trades hain, kuch kabhi na dekhe hue. **Do float arrays return karo:** purane loans ke codes diye kram mein, aur naye loans ke codes. Inputs mat badalna.
