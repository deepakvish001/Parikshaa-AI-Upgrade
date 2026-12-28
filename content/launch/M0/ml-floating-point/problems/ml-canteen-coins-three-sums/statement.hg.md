Canteen ka cash dabba sikke **float32** mein jodta hai, jo sirf lagbhag 7 digits rakhne wala number format hai. Total bada ho to chhota sikka do aise numbers ke beech girta hai jinhe float32 rakh sakta hai, aur uska kuch hissa kho jaata hai. Tum wahi sikke teen tareekon se jodoge aur compare karoge.

Neeche ka har ek jod aur ghatav float32 mein hota hai, isliye uska result sabse paas ke float32 par **round** hota hai.

1. **Seedha:** 0 se shuru karo aur sikke ek ke baad ek jodo, pehle se aakhri tak.
2. **Chhote dabbe ke saath:** ek total $s$ aur ek chhota dabba $c$ rakho, dono shuru mein 0. Dabba batata hai ki $s$ abhi kitna zyada hai (negative: kitna kam). Har sikke $x$ ke liye, kram se, ye steps karo:

$$y = x - c$$

$$t = s + y$$

$$c = (t - s) - y$$

Phir $t$ naya $s$ ban jaata hai. Aakhri $s$ jawab hai.

3. **Aadha aadha karke:** ek sikke ka total wahi sikka hai. $n$ sikkon ke liye, jab $n > 1$, pehle half mein $n / 2$ sikke hain, **neeche** round karke, aur doosre half mein baaki. Isi rule se har half ka total nikaalo, phir dono totals jodo.

**`three_totals(coins)` likho.** `coins` 1-D float32 array hai. Teeno totals is kram mein return karo: seedha, chhote dabbe ke saath, aadha aadha karke. Input ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
