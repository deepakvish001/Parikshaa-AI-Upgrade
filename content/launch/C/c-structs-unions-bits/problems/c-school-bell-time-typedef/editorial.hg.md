## Samasya

**Time type ko naam kaise dete hain aur clock ko kitne bhi minutes aage kaise badhate hain?**

```text
Input      Output
8 30 3     09:10
40 20 15   09:30
           09:45
           08:30 09:45
```

Clock 08:30 par shuru hoti hai. Teen activities 09:10, 09:30 aur 09:45 par khatam hoti hain, aur aakhri line mein shuru ka time aakhri bell ke saath dobara aata hai.

## Samasya samjho

- `Time` apne aap mein type ka naam hona chahiye, jo `typedef` deta hai.
- Function ek time leta hai aur naya time deta hai, isliye shuru ka time waisa hi rehta hai.

> **Note:** length kai din ki ho sakti hai, isliye ek baar wrap karna kaafi nahi.

## Hal tak pahuncho

### Example 1: aadhi raat ke paar

23:50 lo aur 80 minute jodo. Aadhi raat se clock 23 * 60 + 50 = 1430 minutes dikhati hai. 80 jodne par 1510. 1440 se remainder 70 hai, jo hour 1 aur minute 10 mein tootta hai, isliye bell 01:10 par hai.

**Kyun ye example?** isme aadhi raat ka wrap aur 60 se neeche rehne wala minute, dono chahiye.

### Brute force

Clock ko ek ek minute chalao, aur minute 60 hone par hour badhao. Sahi hai, par 1000 lambi activities ke liye 100000000 tak ticks chahiye.

### Optimal

`typedef struct { int hour; int minute; } Time;` likho taaki `Time` type ka naam ban jaaye. Function mein time ko minutes ke ek number mein badlo, `m` jodo, aur poore din hatane ke liye 1440 se remainder lo. 60 se divide karne par hour aur 60 se remainder par minute milta hai. Struct return karo. Argument ek copy hai, isliye function ke andar uske members badalne se kuch nahi bigadta.

## Code likho

Input padho, `add_minutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: minutes se 60 sirf ek baar ghatana; 135 minute ki activity ke baad minute 59 se upar dikhta hai.

**Clock time ko struct mein rakho, aur hisaab minutes mein karo.**
