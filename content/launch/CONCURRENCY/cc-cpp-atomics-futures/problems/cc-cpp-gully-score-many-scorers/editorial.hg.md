## Samasya

**Kai scorer threads ek scoreboard ko bina koi ball khoye kaise update karein?**

```text
Input   Output
2 4     10 1 4 1 2
1 4
2 6
1 -1
2 0
```

Sample 1 ki chaar balls se 4 aur 6 runs, ek wicket aur ek dot ball banti hai, isliye line `10 1 4 1 2` hai.

## Samasya samjho

- Saare threads wahi paanch counters share karte hain.
- Balls ka order matter nahi karta, bas koi khoni nahi chahiye.

> **Note:** atomic counter ek operation ko indivisible banata hai, do operations ko milakar nahi.

## Hal tak pahuncho

### Example 1: do scorers aur ek counter

Maano `runs` 7 hai. Scorer A 7 padhta hai aur scorer B bhi 7 padhta hai. A 7 + 4 = 11 likhta hai. Phir B 7 + 2 = 9 likhta hai, aur A ke chaar runs gayab. `fetch_add` se A ek hi step mein 7 ko 11 banata hai, aur B 11 ko 13.

**Kyun ye example?** isse dikhta hai ki dono reads kisi bhi write se pehle ho gaye, aur yahi poori dikkat hai.

### Brute force

Function par ek mutex sahi hai, par har scorer doosron ka wait karta hai, chahe wo alag counters chhoo rahe hon.

### Optimal

Har counter mein bas jodna hai, isliye har update ke liye ek read-modify-write operation kaafi hai. `fetch_add`, `++` aur `+=` purani value padhte, jodte aur likhte hain, sab ek step mein. Do threads kabhi same purani value se kaam nahi karte. Function ko lock ki zaroorat hi nahi.

## Code likho

Input padho, `recordBall` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: `runs.store(runs.load() + result)` likhna, jo atomic type ki wajah se atomic lagta hai, par hai do alag steps.

**Atomic type tabhi bachata hai jab poora update ek atomic operation ho.**
