Ek railway station par `TRAIN12:leaves at 10:45` jaise notices aate hain. **Pehle** `:` se pehle wala hissa label hai aur uske baad ka sab kuch message hai. Message mein aur bhi `:` ho sakte hain. Jis notice mein `:` hai hi **nahi**, uska label khaali hai aur poora notice hi message hai.

**Function `read_notice(notice, word)` likho.** Wo ek tuple `(label, message, at)` return karta hai. `at` wo index hai (`0` se) jahan **message** mein `word` pehli baar aata hai, ya `-1` agar message mein wo nahi hai. Capital aur small letters alag maane jaate hain.

Function ke aas paas ka program notices padhta hai aur jo tum return karte ho use print karta hai.
