## Samasya

**1 se n tak ka har route is tarah roko ki barricades aur k sabse badi guard fees ka total sabse kam ho.**

```text
Input     Output
4 4 1     14
1 2 4 9
1 3 3 8
2 4 6 2
3 4 5 3
```

Junction 4 me aane wali roads band karne ka kharch 11 aur ek fee 3 hai, yaani 14. Sabse saste barricades 7 ke hain, par unke saath fee 9 aati hai.

## Samasya samjho

- Bill band roads ke poore set par depend karta hai, isliye kisi road ka apna daam nahi hai.
- Agar zyada se zyada `k` roads band hain, to har fee ginti me aati hai.
- Koi route na ho to jawab `0` hai.

> **Note:** Jawab 32 bits se bada ho sakta hai.

## Hal tak pahuncho

### Example 1: fees 7, 5, 2 aur k = 2

Asli bill 7 + 5 = 12 hai. x = 5 par bill 2 · 5 + (7 - 5) = 12 hai. x = 7 par 14 aata hai, aur x = 2 par 4 + 5 + 3 = 12. x = 0 par 14 aata hai. Koi x 12 se neeche nahi jaata.

**Kyun ye example?** Isse dikhta hai ki galat x bill ko sirf badhata hai, isliye hum minimum le sakte hain.

### Brute force

Stadium ki taraf ke junctions ka har set ek cut deta hai, yaani 2^98 sets.

### Optimal

k sabse badi fees ka sum, x par `k · x` aur x se upar ke saare hisson ke total ka minimum hai. Ab dono choices minimum hain, to unka order badal sakte hain. x tay karo: band road ka daam `c + max(p - x, 0)` hai, aur ise minimum cut solve karta hai. Roads ke ek set ke liye bill seedhe tukdon se bana hai jo sirf fees par mudte hain, isliye x = 0 aur fees kaafi hain. Sabse bade x se neeche chalo. Capacity sirf badhti hai, to purana flow sahi rehta hai aur har step usme bas jodta hai.

## Code likho

Input padho, `cheapestNight` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:only-the-largest-guard-fees-ar-run]]

Time complexity O(m · F), F is the time to repair the flow after one change of x hai aur extra space O(n + m) hai.

Aam galti: x par ek hi valley dhoondhna. Har cut ki ek valley hoti hai, par kai cuts ke minimum ki kai hoti hain.

**"k sabse badi" ko threshold par minimum bana do, aur har edge ka phir se apna daam ho jaata hai.**
