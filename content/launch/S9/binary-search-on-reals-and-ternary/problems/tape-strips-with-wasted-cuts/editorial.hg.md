## Samasya

**Wo sabse badi length batao jis par kam se kam `k` barabar strips kat sakein.**

```text
Input    Output
3 5 1    3.000000000
11 7 7
```

Length 3 par teeno rolls 3, 2 aur 2 strips dete hain. 3 se thoda upar sirf 4 milti hain, jo 5 se kam hai.

## Samasya samjho

- `rolls[i]` tape ka ek tukda hai; strip do rolls jodkar nahi banti.
- `w` sirf ek hi roll ki do strips ke beech barbaad hota hai.
- Jawab fraction ho sakta hai, ya `0`.

> **Note:** Thoda error chalta hai, isliye exact fraction nikalne ki zaroorat nahi.

## Hal tak pahuncho

### Example 1: do rolls aur ek chhota hisaab

Rolls 10 aur 4 lo, k = 3 aur w = 1. L = 3 par rolls 2 aur 1 strips dete hain, to 3 chalta hai. L = 4 par bhi 2 aur 1 milti hain, kyunki (10 + 1) / 5 ka poora hissa 2 hai aur (4 + 1) / 5 ka 1 hai. L = 4.5 par roll 10 se 2 aur roll 4 se ek bhi nahi. To jawab 4 hai.

**Kyun ye example?** Isse dikhta hai ki ginti kuch der same rehti hai aur phir girti hai. Humein k se neeche girne se pehle ki aakhri length chahiye.

### Brute force

Best length par koi roll theek j strips me khatam hota hai, to L = (a + w) / j − w. Har roll aur har j ko k tak try karna bahut slow hai jab k 10^9 ke paas ho.

### Optimal

a length ke roll me m strips tab aati hain jab m(L + w) ≤ a + w, to m, (a + w) / (L + w) ka poora hissa hai. L badhne par ye kabhi nahi badhta. Isliye sawaal "kya k strips milti hain?" jawab tak true hai aur uske baad false. low (chalta hai) aur high (nahi chalta) rakho, beech wala test karo, aur 100 baar dohrao. Rounds fixed hon to decimals me loop atakta nahi.

## Code likho

Input padho, `longestStrip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tape-strips-with-wasted-cuts-run]]

Time complexity O(n · 100) hai aur extra space O(n) hai.

Aam galti: `high - low` `0.001` se chhota hote hi ruk jaana, ya 32 bit me ginti rakhna jo overflow ho jaati hai.

**Jab check monotone ho, to real number par fixed rounds ka bisection karo.**
