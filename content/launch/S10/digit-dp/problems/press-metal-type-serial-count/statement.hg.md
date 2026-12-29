1 se `N` tak ke wo numbers gino jo kisi digit ko allowed se zyada baar use nahi karte.

- Digit `d` ke `stock[d]` metal pieces hain, `d` 0 se 9 tak.
- Numbers bina leading zeros ke likhe jaate hain. Ek chhaapne ke baad uske pieces wapas box me.
- Number **set ho sakta hai** agar har digit `d` ke liye wo `d` ko zyada se zyada `stock[d]` baar use kare.

**1 se shuru karke aise kitne numbers set ho sakte hain?** Jawab modulo `1000000007` print karo.

Function `countSettable(n, stock)` likho (Python aur C me: `count_settable`), jahan `n` `N` ki string hai.
