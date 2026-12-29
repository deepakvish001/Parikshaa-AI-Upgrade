Same float32 sikke teen tarike se jodo aur teeno totals lautao.

float32 sirf lagbhag 7 digits rakhta hai, isliye bada total hone par chhote sikke ka kuch hissa kho jaata hai. Neeche ka har jod aur ghatav float32 me hota hai: jawab sabse paas wale float32 par **round** hota hai.

1. **Seedha:** 0 se shuru karo aur sikke pehle se aakhri tak ek ek karke jodo.
2. **Chhote dabbe ke saath:** ek total $s$ aur ek dabba $c$ rakho, dono shuru me 0. Dabbe me ye hota hai ki $s$ abhi kitna zyada hai (negative: kitna kam). Har sikke $x$ ke liye, order me:

$$y = x - c$$

$$t = s + y$$

$$c = (t - s) - y$$

Phir $t$ naya $s$ ban jaata hai. Aakhri $s$ jawab hai.

3. **Aadhe aadhe:** ek sikke ka total wahi sikka hai. $n$ sikkon ($n > 1$) me pehle hisse me $n / 2$ sikke, **neeche** round karke, aur doosre me baaki. Har hisse ka total isi niyam se nikaalo, phir dono totals jodo.

**`three_totals(coins)` likho.** `coins` 1-D float32 array hai.

**Teeno totals is order me return karo: seedha, chhote dabbe wala, aadhe aadhe wala.** Input ko mat badalna.

Aas paas ka program cases padhta hai aur results print karta hai.
