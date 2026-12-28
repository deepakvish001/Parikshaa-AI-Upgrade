## Samasya

**F-beta ke formula ko ulta ghumao, taaki wo chahe gaye score ke liye precision de.**

```text
Input             Output
1                 0.600000
3                 0.428571
0.800 2.0 0.750   -1.000000
0.600 1.0 0.500
0.500 1.0 0.700
```

Recall 0.8, beta 2 aur target 0.75 par upar 0.75 guna 0.8 hai, yaani 0.6, aur neeche 5 guna 0.8 minus 4 guna 0.75 hai, yaani 1. Isliye precision 0.6 hai.

## Samasya samjho

- Formula mein beta ka square hai, isliye beta 2 ka matlab 4 hai.
- Recall tay ho to precision badhne par score badhta hai, isliye zyada se zyada ek jawab hota hai.
- Neeche 0 ya usse kam aaye to matlab koi bhi precision kaafi nahi.

> **Note:** Sabse achha score wo hai jo precision 1 par milta hai. Target usse upar ho to sirf behtar recall madad karega.

## Hal tak pahuncho

### Example 1: ek chhoti search

Recall 0.5, beta 1, target 0.6. Tab 0.6 guna (P + 0.5) barabar hona chahiye 2 guna P guna 0.5 ke, jo P hai. To 0.6 P + 0.3 = P, aur 0.4 P = 0.3. Precision 0.75 hai. Check: 2 · 0.75 · 0.5 / 1.25 = 0.6.

**Kyun ye example?** Target recall se bada hai, phir bhi mil jaata hai.

### Brute force

Beech ki precision aazmao, dekho score kam hai ya zyada, aur range aadhi karo. Har sawaal ke lagbhag 60 rounds se jawab milta hai, par har sawaal ko ye saare rounds dene padte hain.

### Optimal

Neeche wale hisse se multiply karo: `T·β²·P + T·R = (1 + β²)·P·R`. P ko ek taraf lao aur divide karo: `P = T·R / ((1 + β²)·R − β²·T)`. Ise poore array par chalao, aur wahin divide karo jahan neeche wala hissa 0 se bada ho. Phir 1 se bade har result ko -1 kar do.

## Code likho

Input padho, `precision_needed` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Sirf 1 se bade result ko check karna. Neeche 0 se kam ho to result negative aata hai, jo chhota lagta hai par precision nahi hai.

**Pehle kaagaz par hal karo, phir poochho ki jawab kab maayne rakhta hai.**
