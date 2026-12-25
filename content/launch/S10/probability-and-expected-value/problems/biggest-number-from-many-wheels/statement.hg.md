Gaon ke mele me `n` lottery wheels hain. Wheel `i` me `m_i` barabar sectors hain, aur har sector par ek number hai. Ek wheel ke kai sectors par same number ho sakta hai.

Saare wheels ek ek baar ghumaye jaate hain, independently. Wheel ka har sector pointer par rukne ke liye equally likely hai. Prize, rupaye me, dikhe hue `n` numbers me **sabse bada** number hai.

**Expected prize nikalo**, modulo `998244353`. Jawab ek fraction `P/Q` hai; `P · Q^(-1) mod 998244353` print karo.

Function `biggestPrize(wheels)` likho (Python aur C me: `biggest_prize`) jo ye value lautaye.
