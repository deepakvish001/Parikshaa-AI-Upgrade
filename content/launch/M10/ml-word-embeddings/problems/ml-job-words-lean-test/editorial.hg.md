## Samasya

**Naapo ki kaam ke words ke do group kitna alag jhukte hain, aur aankh band karke baantne par kitni baar utna ya zyada jhukaav aata hai.**

```text
Input     Output
1         1.600000 0.960769 0.333333
2 1 1 2
1 0
0.6 0.8
0 1
0.8 0.6
1 0
0 1
```

Jhukaav 1, -0.2, -1, 0.2 se gap 1.6 aur effect 0.8 / 0.832666 = 0.960769 milta hai. Chhe mein se do tareeke gap tak pahunchte hain, isliye chance 0.333333 hai.

## Samasya samjho

- Gap mein sum hai, effect mein mean; sirf effect group ke size se azaad hai.
- Chance sirf ek taraf dekhta hai: bahut negative gap ka chance 1 ke paas hota hai.
- Asli grouping hamesha gina jaata hai, isliye chance kabhi 0 nahi hota.

> **Note:** $n = 2$ par sabse chhota chance 1/6 hai. Thode se words zyada saabit nahi kar sakte, effect kitna bhi bada dikhe.

## Hal tak pahuncho

### Example 1: har group mein do words

Jhukaav 0.5, 0.3 ke saamne 0.1, -0.1. Gap 0.8 - 0 = 0.8 hai. Saare jhukaav milkar 0.8 hain, isliye sum $q$ wale naye group ka gap $2q - 0.8$ hai. Chhe sums 0.8, 0.6, 0.4, 0.4, 0.2, 0 hain, aur sirf 0.8 se gap 0.8 aata hai. Chance 1/6 hai.

**Kyun ye example?** Isse dikhta hai ki har tareeke ka ek sum kaafi hai.

### Brute force

Saare $2^{2n}$ masks aazmao aur har baar dono groups jodo. $n = 10$ par ye lagbhag ek million masks hain, jinme 184,756 mein das ones hain, har ek mein 20 jod.

### Optimal

Saare vectors ki length 1 karo. Do matrix products aur logon ke words par mean se $2n$ jhukaav milte hain. `combinations` se $n$ jagahon ke saare chunaav likho, unhe ek index table mein rakho, aur `lean[picks]` ke row sums lo. Sum ka do guna minus total har tareeke ka gap hai. Thodi si chhoot ke saath compare karo, kyunki barabar gap aakhri bits mein alag ho sakte hain.

## Code likho

Input padho, `lean_test` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(C(2n, n) · n + n · (a + b) · d) hai aur extra space O(C(2n, n) · n) hai.

Aam galti: Sirf bade gap ginna. Tab asli grouping chhoot jaata hai, aur sabse saaf jhukaav ka chance 0 aata hai, jo koi finite test nahi keh sakta.

**Har word ko ek number banao, phir har naye grouping ko vote dene do.**
