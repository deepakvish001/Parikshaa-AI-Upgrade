Reservation window ki token machine me ek line me `n` wheels hain. Left se gino to wheel `i` par `0` se `size[i] - 1` tak ka number dikhta hai. Wheels ke **size alag-alag** ho sakte hain.

Ek press sabse right wale wheel me 1 jodta hai. Jab koi wheel `size[i] - 1` par ho aur use 1 aur mile, to wo `0` ho jaata hai aur apne left wale wheel me 1 jodta hai. Sabse left wheel se nikla carry **kho jaata hai**: machine bas dobara shuru ho jaati hai.

Abhi wheels par `now` dikh raha hai. Button `k` baar dabaya jaata hai, aur `k` me hazaron digits ho sakte hain.

**Batao saare presses ke baad wheels par kya dikhega.**

Function `afterPresses(size, now, k)` likho (Python aur C me: `after_presses`). `k` Python me poora number hai aur baaki languages me uske decimal digits. Function `n` wheel values left se right lautata hai.
