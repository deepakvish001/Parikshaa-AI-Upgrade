## Samasya

**Har stock column ko uske apne jhuke loss se aur kitni baar poora pada isse parkho, aur wo din gino jinke levels ulte order mein hain.**

```text
Input       Output
1           3.000000 0.500000
4 2         1.050000 1.000000
0.50 0.90   1
20 25 40
35 30 45
50 40 60
28 32 30
```

Target 0.50 par dono taraf litre ka daam barabar hai, isliye misses 5, 5, 10, 4 se 12 banta hai, yaani roz 3. 0.90 par kuch kam nahi pada, aur bache 42 litre sirf 0.1 ke hisaab se lage.

## Samasya samjho

- `truth` ko shape `(n, 1)` chahiye taaki wo apni row ke har column se mile.
- Multiplier column ka hai, taraf har akele gap ki.
- Barabar numbers theek hain: stock poora hai, aur koi takraav nahi.

> **Note:** Poore pade dinon ka hissa target se compare karo. 0.90 wala column agar 60 percent dinon par hi poora pade, to wo zyada vaada kar raha hai.

## Hal tak pahuncho

### Example 1: phoolon ka thela

Target 0.8, sales 10 aur 20, dono din level 15. Din 1 par 5 bache, har ek 0.2: 1. Din 2 par 5 kam pade, har ek 0.8: 4. Mean loss 2.5 hai aur level aadhe dinon par poora pada.

**Kyun ye example?** 5 ka wahi gap kam padne ki taraf chaar guna mehnga hai.

### Brute force

Loop mein har loss nikaalo aur har din targets ki saari jodiyan compare karo. 20 targets par ye roz 400 checks hain, lagbhag sab bekaar.

### Optimal

Gaps ki ek table se loss aur coverage milte hain. Takraav ke liye columns ko badhte target ke order mein rakho. Agar koi level apne baayein wale se neeche nahi, to poori row badhti hai, isliye padosi kaafi hain. Har row se poocho ki koi padosi jodi girti hai ya nahi, phir rows gino.

## Code likho

Input padho, `stock_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · q) hai aur extra space O(n · q) hai.

Aam galti: Columns ko jaise aaye waise hi compare karna. Targets ka order tay nahi hai, isliye achhe din toote dikhte hain aur toote din nikal jaate hain.

**Miss ka daam jhukaav tay karta hai, aur jhukaav hi target hai.**
