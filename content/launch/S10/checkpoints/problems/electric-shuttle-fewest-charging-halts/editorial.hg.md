## Samasya

**Stops ke tree par har trip ke liye kam se kam charges batao.**

```text
Input    Output
6 3 10   2
1 6      0
2 7      0
1 4
4 8
4 3
3 6
2 4
5 5
```

Pehli trip me shuttle stop 3 se stop 6 tak 20 metres jaati hai aur range 10 hai. Use 2 aur 1 par rukna padta hai, to jawab 2 hai.

## Samasya samjho

- `a` aur `b` trip ke sire hain, aur unke beech raasta ek hi hai.
- Charge sirf stop par hota hai, isliye sirf raaste ki length se jawab tay nahi hota.
- Pehli battery free hai: jawab drives ki ginti minus 1 hai.

> **Note:** Seedhi line par greedy niyam sahi hai: hamesha sabse door wale stop tak jao jahan ek battery pahunchati hai.

## Hal tak pahuncho

### Example 1: ek chhoti line aur ek mod

Ek line me stops lo, sadkein 4, 4, 4 metres ki aur range 8. Ek sire se shuttle 8 metres chalti hai, ek baar charge hoti hai, aur aakhri 4 chalti hai. Jawab 1 hai.

**Kyun ye example?** Isse dikhta hai ki greedy drives ginta hai, aur charges ek kam hote hain.

### Brute force

Trip ka raasta lo aur stop dar stop wahan pahunchne ki sabse kam batteries nikalo. Lambi line par 25000 trips ke liye ye bahut slow hai.

### Optimal

Tree ko stop 1 par root karo. Har stop ke liye zyada se zyada r metres upar wala sabse ooncha ancestor nikalo, aur 2^j aisi drives ki table banao. Trip ke liye lowest common ancestor nikalo. Har sire se utni drives lo jitni uske strictly neeche rehte hue ho sakein. Dono siron se greedy, ek sire se greedy jitna hi achha hai. Phir dono points top se judte hain: doori r tak ho to ek drive, warna do.

## Code likho

Input padho, `chargeCounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:electric-shuttle-fewest-chargi-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: top junction par hamesha charge karna, ya raaste ki length ko r se divide karna.

**Raaste ka greedy tree par jump table ban jaata hai, aur dono hisse top par milte hain.**
