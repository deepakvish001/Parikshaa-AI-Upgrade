## Samasya

**Har curve ke liye allowed gap dhoondho jisme sabse badi mumkin galti sabse kam ho, slope naapne ke do tareekon ke liye.**

```text
Input           Output
1               1.000000000 4.000000000 1.000000000 1.500000000
1 4 3 0.5 1.5
```

h = 1 par forward plan mod se 2 aur readings se 2 khota hai. Central plan sirf 0.5 aur 1.

## Samasya samjho

- `m2` sirf forward plan ke liye hai aur `m3` sirf central ke liye.
- Limits ghaati ka ek hissa kaat deti hain; sabse neecha allowed point ek sira bhi ho sakta hai.
- `eps` 0 yaani perfect readings, isliye bade gap ka koi fayda nahi.

> **Note:** Code mein `eps` float ki rounding galti hai. Isiliye log forward ke liye $10^{-8}$ aur central ke liye $10^{-5}$ ke paas ka step lete hain, $10^{-16}$ nahi.

## Hal tak pahuncho

### Example 1: tang limit

Lo eps = 1, m2 = 1, limits 3 se 5. Free gap √4 = 2 hai, 3 se kam. Isliye h = 3 aur error 1.5 + 0.6667 = 2.1667. Free gap par error 2 hota.

**Kyun ye example?** Isse dikhta hai ki h khiskane ke baad error dobara nikaalna padta hai.

### Brute force

Range ko baar baar aadha karo, dekhte hue ki beech mein error badh raha hai ya gir raha hai. Chalta hai, par har curve ke liye kai dozen steps lagte hain.

### Optimal

Har error ke derivative ko 0 rakho. Forward deta hai $h = \sqrt{4\varepsilon / A}$, central deta hai $h = (3\varepsilon / B)^{1/3}$. Us point se pehle error girta hai aur baad mein badhta hai, isliye bahar ki value paas wali limit par aati hai. Mod na ho to error sirf girta hai: `hi` lo, ya `eps` bhi 0 ho to `lo`.

## Code likho

Input padho, `best_gaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Limit ne `h` ko khiska diya, phir bhi free gap ka error batana.

**Badhne wali galti ko ghatne wali galti se balance karo, phir limits ka dhyan rakho.**
