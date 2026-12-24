## Samasya

**Har plumber message par abhi ki sabse badi severity wala leak karta pipe batao.**

```text
Input   Output
7       3 1 0
3 4
1 7
3 9
1 2
0 0
0 0
0 0
```

Pipe 3 aur 1 do baar report hote hain, aur sirf doosri report gini jaati hai. Pehle 9 wala pipe 3, phir 2 wala pipe 1, phir kuch nahi.

## Samasya samjho

- Report us pipe ki purani severity ki jagah leti hai.
- Theek hua pipe nayi report ke baad hi dobara leak karta hai.
- 0 jawab matlab koi pipe leak nahi kar raha.

> **Note:** Heap top jaldi de deta hai, par andar kisi diye hue pipe ko jaldi nahi dhoond sakta.

## Hal tak pahuncho

### Example 1: kam ki gayi report

Pipe 4 par 10, pipe 6 par 7, aur phir pipe 4 par 3 report hota hai. Plumber nikalta hai. Top entry kehti hai pipe 4 ka 10, par array me 3 hai, to wo hata di. Agli entry, pipe 6 ka 7, match karti hai aur pipe 6 theek hota hai.

**Kyun ye example?** Isse dikhta hai ki heap ka top purana ho sakta hai.

### Brute force

Leak karte pipes ka map rakho aur har visit par scan karo. 50000 leaks aur 50000 visits par ye ek billion se zyada steps hai.

### Optimal

`now[pipe]` me abhi ki severity rakho, leak na ho to 0. Har report use likhti hai aur severity, phir pipe number ke kram wali nayi entry push karti hai. Visit par wo entries pop karo jinki severity `now` se alag hai. Pehli match karne wali jawab hai: uska `now` 0 karo. Har entry ek baar push aur zyada se zyada ek baar pop hoti hai.

## Code likho

Input padho, `fixOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:leaking-pipe-latest-report-fir-run]]

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: purani entries skip karna bhoolna, ya fix ke baad `now` saaf na karna, jisse wahi pipe do baar theek hota hai.

**Heap me entries ko purana maano aur tabhi hatao jab wo upar aayein.**
