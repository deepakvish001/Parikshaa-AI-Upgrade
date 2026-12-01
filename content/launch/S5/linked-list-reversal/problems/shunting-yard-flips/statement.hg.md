Kazipet ke coaching depot ka apna ek chhota shunting yard hai. Har shaam depot in-charge Lakshmi Reddy madam ek rake ke coaches use dhulaai ke liye bhejne se pehle phir se jamaati hain. Rake me `n` coaches hain jinke numbers `1` se `n` tak hain, ek line me jude hue. `h` sabse aage wala coach hai, aur har coach `i` ke liye, `next[i]` coach `i` ke peeche juda coach hai, ya `0` agar coach `i` aakhri hai.

Yard me ek balloon loop hai, ek track jo coaches ke ek group ko palat deta hai. To Lakshmi madam ke har move me teen numbers `l`, `r` aur `p` hote hain, aur wo aise chalta hai:

1. **Kaato.** Jagah `l` se `r` tak ke coaches (aage se gine hue, `1` se shuru) alag karke ek piece ki tarah kheench liye jaate hain. Piece se pehle aur baad wale coaches aapas me jod diye jaate hain, to baaki rake band ho jaata hai.
2. **Palto.** Piece balloon loop ka chakkar laga kar **palat kar** wapas aata hai: uska aakhri coach ab pehla hai.
3. **Jodo.** Palta piece **bache rake ke `p`-ve coach ke baad** joda jaata hai. Agar `p = 0`, to wo bilkul aage jaata hai.

`p` hamesha piece kaatne ke **baad** wale rake me gina jaata hai, to `0 ≤ p ≤ n − (r − l + 1)`.

Jaise, agar rake `4 1 6 2 5 3` hai aur move `l = 2`, `r = 4`, `p = 3` hai, to piece `1 6 2` hai, bacha rake `4 5 3` hai, palta piece `2 6 1` hai, aur naya rake `4 5 3 2 6 1` hai.

Tumhe kai rakes milte hain, har ek apne moves ke saath. **Har rake ke liye uske saare moves kram se karo aur coaches aage se peeche print karo.**

Ek function `shunt(nxt, l, r, p)` likho jo ek move **sirf links badal kar** kare. `nxt` ke slot `0` ko rake ke aage ek dummy coach ki tarah use karo: `nxt[0]` hamesha sabse aage wala coach hai. Coaches ko array me copy mat karo. Tum array ki jagah pointers ya references ke saath asli nodes bhi bana sakte ho.

> **Note:** Rake me `2000` coaches aur `2000` moves ho sakte hain. Ek move rake par kuch baar chal sakta hai, par jo move har coach ko phir se aage se laata hai wo bahut dheema hai.
