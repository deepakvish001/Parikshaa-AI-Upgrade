## Samasya

**Flows par ranges me cap lagta hai aur badhat hoti hai, diye hue minutes par. Batao ab tak ek range se kitni gaadiyan guzri.**

```text
Input       Output
3 5         46
4 9 1       44
1 2 1 3 4   85
3 4 1 3
2 5 2 3 3
3 7 2 2
3 7 1 3
```

Minute 2 ka cap sirf stretch 2 ko chhoota hai, kyunki baaki flow 4 ya kam hain. Isliye road pehle har minute 14 gaadiyan deti hai aur phir 9.

## Samasya samjho

- Cap sirf `x` se upar ke flows badalta hai, aur wo alag alag matra me gir sakte hain.
- Cap ke baad flow phir se `x` se upar ja sakta hai.

> **Note:** Minutes door door ho sakte hain, 100000 tak. Sirf events matter karte hain, beech ke minutes nahi.

## Hal tak pahuncho

### Example 1: ek stretch par do badlav

Ek stretch ka flow 8 hai. Minute 3 par wo 5 ho jaata hai, aur minute 10 par 6. Debt `3 · (-3) + 10 · 1 = 1` hai. Minute 12 par formula `12 · 6 − 1 = 71` deta hai. Haath se 24 + 35 + 12 = 71 hai.

**Kyun ye example?** Formula sirf abhi ka flow aur ek rakha hua number leta hai, phir bhi poora past jaanta hai.

### Brute force

Har event par har stretch ki ginti aage badhao. Ye 40000 · 20000 = 800 million steps hain.

### Optimal

`debt` rakho, yaani (minute · badlav) ka jod. Minute `T` par total `T · flow − debt` hai, aur blocks ke jod par bhi yahi chalta hai. Ab har event bas flows aur debts me jod hai. Cap ke liye har block apna sabse bada flow, doosra sabse bada, aur sabse bade ki ginti jaanta hai. Agar cap in dono ke beech hai, to poore sabse bade group ki giraavat ek hi number hai. Use sirf us group ke tag ki tarah bhejo. Agar cap doosre sabse bade se upar nahi hai, to neeche jao: wahan groups mil jaate hain, aur isi se extra steps ka kharcha nikalta hai.

## Code likho

Input padho, `carTotals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:capped-road-car-totals-run]]

Time complexity O((n + q log n) log n) amortized hai aur extra space O(n) hai.

Aam galti: sabse bade group ka tag dono children ko dena. Use sirf wahi child le sakta hai jiske paas block ka sabse bada flow hai.

**Time par jod, abhi ki value guna ghadi hai, minus ek debt jo sirf value badalne par badalta hai.**
