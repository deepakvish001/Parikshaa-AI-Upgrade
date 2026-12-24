## Samasya

**Jab w din ke har hisse me zyada se zyada r chhuttiyan hon, tab sabse badi joy nikalo.**

```text
Input     Output
4 3 1     12
5 9 4 7
```

3 din ke hisse aur ek chhutti me din 1 aur 4 kaafi door hain aur 12 dete hain.

## Samasya samjho

- `joy[i]` sirf chhutti wale din ginta hai.
- Niyam `w` din ke har hisse par jaancha jaata hai, sirf alag blocks par nahi.
- `r` 0 ho sakta hai, tab jawab 0 hai.

> **Note:** Aaj ke saath ek hisse me sirf pichhle kuch din aa sakte hain, aur `w` chhota hai.

## Hal tak pahuncho

### Example 1: lalach banaam sabr

w 3, r 1 aur joy 8, 0, 0, 9, 8 lo. Din 1 aur 4 se 17 milta hai, aur din 1 aur 5 se 16, to best 17 hai.

**Kyun ye example?** Isse dikhta hai ki har choice ko aage ke dinon par uske asar se tolna padta hai.

### Brute force

Chhutti ke har set ko aazmao aur saare hisse jaancho. 2 ki power n sets hain.

### Optimal

State pichhle w-1 dinon ka mask hai, chhutti wale din ka bit 1. Aaj padhai hamesha kar sakte ho: mask shift karo aur 0 jodo. Chhutti tabhi jab mask me `r` se kam ek hon: shift karke 1 jodo aur `joy[i]` jodo. Har mask ki best joy rakho. Zyada se zyada 512 masks aur 2000 din.

## Code likho

Input padho, `bestBreaks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rest-days-window-rule-run]]

Time complexity O(n · 2^w) hai aur extra space O(2^w) hai.

Aam galti: sirf `1..w`, `w+1..2w` blocks jaanchna. Border paar karne wala hissa niyam tod sakta hai.

**Pichhle w dinon par niyam ho, to state pichhle w-1 faisle hain.**
