## Samasya

**n gaanon ko k ragas me baantne ke tareeke gino jisme lagaataar d gaane alag hon.**

```text
Input   Output
5 4 2   6
```

Sample 1 me ek joda raga share karta hai, aur wo padosi nahi ho sakta: 10 - 4 = 6 jode.

## Samasya samjho

- Plan sirf ye batata hai ki kaun se gaane raga share karte hain.
- Theek k ragas use hone chahiye.
- d = 1 ho to koi rok nahi.

> **Note:** Concert d se chhota ho to ek hi plan hai, har gaane ka apna raga, isliye k = n hona chahiye.

## Hal tak pahuncho

### Example 1: paanch gaane, d teen

5 gaane, 4 raga aur d = 3 lo. Pehle 2 gaane 2 groups kholte hain. Har agle gaane ke liye pichhle 2 gaanon ke groups band hain. Ye 3 gaanon ko 2 groups me baantne ke barabar hai, jiske 3 tareeke hain: share karne wala joda gaane 1 aur 4, 1 aur 5, ya 2 aur 5 hai.

**Kyun ye example?** Teeno jode haath se likhe ja sakte hain aur formula se milte hain.

### Brute force

Gaana dar gaana group do aur gino. Plans Bell numbers ki tarah badhte hain, 15 gaanon ke aage naamumkin.

### Optimal

Gaane kram se jodo. Pehle d-1 gaane apna apna naya group kholte hain. Har agle gaane se theek pehle d-1 alag groups hain jo uske liye band hain. g groups hon to uske paas g-(d-1) purane choice ya ek naya group hai. Ye bina rok wale baantne ka hi niyam hai jisme g-(d-1) groups hon. To jawab S(n-d+1, k-d+1) hai. Ek akele aise number ke liye table nahi chahiye: S(N,K), (-1)^i (K-i)^N / (i! (K-i)!) ka sum hai, fast power se O(K log N) me.

## Code likho

Input padho, `countPlans` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:songs-spaced-ragas-radio-night-run]]

Time complexity O(k log n) hai aur extra space O(k) hai.

Aam galti: n tak poori table banana, ya k < d aur n < d wale case bhool jaana.

**Agar koi niyam hamesha utne hi choice rokta hai, to unhe ghata do, niyam gayab.**
