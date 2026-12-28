## Samasya

**Har likhe claim ke liye tay karo ki rounded table use saabit karti hai, kaat deti hai, ya khula chhodti hai.**

```text
Input              Output
1                  -1
2 2 6              1
1 0                1
80.0 91            0
75.0 90            -1
points 0 0 1 5     1
points 0 0 1 4.9
better 0 0 1 5
cut 0 0 1 21
best 1 0 0 0
wins 0 0 1 1
```

80.0 aur 75.0 mein 5 points ka farq dikhta hai, par true gap 4.9 ho sakta hai. Isliye "kam se kam 5 points" khula hai, jabki "kam se kam 5 percent behtar" saabit hai.

## Samasya samjho

- Points, percent behtar aur percent kam errors, ek hi jode ke teen alag numbers hain.
- Aadhi unit gap ke dono taraf lagti hai, isliye 1 decimal wali do values ka gap sirf 0.1 tak pata hai.
- Accuracy 100 par rukti hai, isliye chhape 100.0 ke peeche error 0 ho sakta hai.

> **Note:** 97 banaam 96 (bina decimals) mein error cut 0 se 44 percent tak kuch bhi ho sakta hai. 100 ke jitna paas, chhupe digits utne bhaari.

## Hal tak pahuncho

### Example 1: 90 banaam 80, bina decimals

Claim hai "errors 50 percent ghatata hai". Sabse bedard table: 89.5 aur 80.5, errors 10.5 aur 19.5, cut 46 percent. Sabse meharbaan: 90.5 aur 79.5, errors 9.5 aur 20.5, cut 54 percent. Isliye table se pata nahi chalta.

**Kyun ye example?** Chhape errors 10 aur 20 se claim bilkul sahi lagta hai.

### Brute force

Har value ka har sira try karo. Ek jode ke liye sahi hai, par 10 sets ke average mein 20 chhupi values aur ek million kone hain.

### Optimal

Har kind `A` badhne par aur `B` ghatne par aasaan hota hai; `cut` mein ye dekhne ke liye saare `B` ek taraf le jao. Isliye sirf do tables jaancho: `a` neeche aur baaki upar, aur uska ulta. Multiply karke poore numbers milao, kyunki kai claims theek sire par baithte hain.

## Code likho

Input padho, `judge_claims` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((r + q) c) hai aur extra space O((r + q) c) hai.

Aam galti: `b` ke errors ko gain mein ek value dena aur divisor mein doosri. Wo ek hi number hai.

**Claim maanne se pehle poochho ki jo digits nahi dikhte wo kya hone chahiye.**
