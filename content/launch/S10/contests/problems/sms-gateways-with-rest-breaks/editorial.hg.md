## Samasya

**Wo pehla second batao jab tak saare gateway milkar k SMS poore kar dein.**

```text
Input   Output
2 7     11
2 2 3
3 5 0
```

Gateway 1 ke SMS 2, 4 par poore hote hain, phir 3 second rest, phir 9 aur 11 par. Gateway 2 ke 3, 6 aur 9 par. Second 11 par total 7 SMS hain, aur second 10 par sirf 6.

## Samasya samjho

- Gateway `c` SMS lagataar bhejta hai, `r` second rest karta hai, aur dohrata hai.
- Saare gateway ek saath kaam karte hain.
- Aadha bheja hua SMS nahi gina jaata.

> **Note:** Aakhri zaroori burst ke baad wala rest matter nahi karta, kyunki humein sirf k-va SMS kab hua ye chahiye.

## Hal tak pahuncho

### Example 1: ek gateway, chhota sa rest

`a = 1`, `c = 3`, `r = 5` aur `k = 5` lo. Cycle 8 second ka hai. Time 8 par 3 SMS hain. Time 9 par 4, aur time 10 par 5. Time 7 par gateway rest me hai aur abhi bhi sirf 3 hain.

**Kyun ye example?** Time 7 par seedha division `7 / 1` 7 SMS bata deta. `c` wala cap hi ise rokta hai.

### Brute force

Heap se simulate karo aur SMS ek ek nikaalo. 10^12 SMS ho sakte hain, ye kabhi khatam nahi hoga.

### Optimal

Agar `T` second kaafi hain to zyada second bhi kaafi honge. Isliye `T` par binary search karo. Ek gateway ka cycle `c·a + r` second ka hai. Poore cycles gino, phir adhoore cycle ke SMS jodo, zyada se zyada `c`. Total `k` tak pahunche to jodna band karo, kyunki poora sum 64 bit se bahar ja sakta hai. Search ki upar wali had akele pehle gateway se milti hai, lagbhag `2·10^18`.

## Code likho

Input padho, `earliestTime` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sms-gateways-with-rest-breaks-run]]

Time complexity O(n · log V), V is about 2·10^18 hai aur extra space O(n) hai.

Aam galti: `c` wala cap bhool jaana, ya bina ruke saari ginti 64 bit number me jodna.

**Cheezein simulate mat karo; poochho ki time T tak kitni ho chuki hain.**
