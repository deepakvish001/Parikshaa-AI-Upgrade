## Samasya

**Zyada se zyada ek swap se line ko jitna ho sake bada banao, par abhi wali se chhota.**

```text
Input       Output
5           1 7 4 6 9
1 9 4 6 7
```

9 ke peeche 4, 6 aur 7 khade hain, sab chhote. 7 lene se doosri jagah jitni ho sake badi rehti hai, aur usse pehle kuch nahi badalta.

## Samasya samjho

- Chhoti line pehli alag jagah se tay hoti hai.
- Swap optional hai: badhti line waisi hi rehti hai.
- Barabar numbers kai jagah ho sakte hain, tab kaunsi copy lein ye matter karta hai.

> **Note:** Values ek million tak hain, isliye unhe single digit mat samjho.

## Hal tak pahuncho

### Example 1: repeat hone wala chhota number

5 2 2 3 lo. Aakhri drop 5 par hai. Uske peeche sabse bada chhota number 3 hai, swap karo: 3 2 2 5. 4 1 1 me sabse bada chhota number 1 hai, aur uski pehli copy lete hain: 1 4 1, jo 1 1 4 se badi hai.

**Kyun ye example?** Isse dikhta hai ki copies hon to sabse left wali badi line deti hai, ek case jo bahut solutions chhod dete hain.

### Brute force

Har joda swap karo, nayi line ko shuru wali se milao aur best rakho. 100000 players par ye arabon jode hain.

### Optimal

Badalne wali jagah jitni peeche ho sake utni honi chahiye. Aakhri drop ke peeche numbers left se right kabhi ghatte nahi, to us hisse ke andar koi swap use chhota nahi karta. Isliye `i` wo aakhri index hai jahan `a[i] > a[i+1]`. Wahan peeche se sabse badi chhoti value rakho. Barabar copies me sabse left wali lo, kyunki tab bada number `a[i]` jitna ho sake aage rehta hai.

## Code likho

Input padho, `oneSwapDown` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-larger-jersey-line-one-run]]

Time complexity O(n) hai aur extra space O(1) besides the line hai.

Aam galti: chuni hui value ki sabse right copy lena, jisse bada number peeche chala jaata hai aur line zaroorat se chhoti banti hai.

**Jitni peeche ho sake us jagah ko, jitna kam ho sake utna badlo.**
