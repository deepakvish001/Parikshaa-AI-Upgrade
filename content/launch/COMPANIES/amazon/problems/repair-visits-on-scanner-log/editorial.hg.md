## Samasya

**Sabse lamba stretch batao jiski failure runs zyada se zyada `k` visits me theek ho jaayein.**

```text
Input     Output
2 1       4
0110111
```

`m = 2` aur 1 visit me stretch me zyada se zyada 2 failures ki ek run ho sakti hai. Best length 4 hai.

## Samasya samjho

- Runs stretch ke andar naapi jaati hain, to koi bhi end run ko kaat sakta hai.
- `len` length ki run ki cost `len / m` hai, upar round karke.
- Good scan hamesha run khatam karta hai.

> **Note:** Sahi stretch ke andar ka chhota stretch bhi sahi hai, isliye sirf aage badhne wali window kaafi hai.

## Hal tak pahuncho

### Example 1: left par kati hui run

`1111100`, `m = 3` aur 1 visit lo. Poore log me 5 ki run hai, jise 2 visits chahiye. Teesre parcel se shuru karo to andar 3 failures hain, to 1 visit. Stretch `11100` ki length 5 hai.

**Kyun ye example?** Best stretch run ke beech se shuru hota hai, isliye run ke start se gine blocks galat honge.

### Brute force

Saare start aur end try karo aur har baar runs gino. 200000 parcels par 20 billion stretches hain, bahut zyada.

### Optimal

Right end aage badhao. Agar wo failure hai, to dekho uski run window ke andar kitni lambi hai. Jab ye length 1, `m + 1`, `2m + 1` waghera ho, ek visit aur chahiye. Jab tak visits `k` se zyada hain, left end aage karo. Left wali run par yahi test batata hai ki failure hataane se visit bachi ya nahi. Har run kahan khatam hoti hai ye pehle store karo.

## Code likho

Input padho, `longestStretch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:repair-visits-on-scanner-log-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: window me `k·m` failures allow kar dena. Ek visit good scan ko paar nahi kar sakti.

**Jab window ki cost length ke saath sirf badhti ho, to dono ends par cost update rakho.**
