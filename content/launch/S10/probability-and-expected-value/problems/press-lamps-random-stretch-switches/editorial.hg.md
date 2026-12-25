## Samasya

**k random range flips ke baad jalte lamps ke blocks ki expected ginti nikaalo.**

```text
Input   Output
3 2 2   1
1 2
2 3
```

Sample 1 me chaaron gaps aadhe chance se kinara hain. Average me 2 kinare bante hain, yaani 1 stretch.

## Samasya samjho

- Har press `m` me se ek random switch hai, aur presses independent hain.
- Stretch jalte lamps ka wo block hai jo kisi taraf aur nahi badh sakta.
- `k = 0` ho to sab band rehta hai.

> **Note:** Stretches ki ginti padosiyon par saath me tiki hai, isliye akele lamp ke chance kaafi nahi.

## Hal tak pahuncho

### Example 1: do switches wala ek gap

m = 5 lo aur ek gap jahan 2 switches rukte hain. Us gap ke do lamps tab alag honge jab un 2 switches par kul odd baar press ho. Har press unpar 2/5 chance se padta hai. k = 1 me gap 2/5 chance se alag hai, aur formula (1 − 1/5)/2 = 2/5 deta hai.

**Kyun ye example?** Isse dikhta hai ki sirf wahi switches matter karte hain jinka sira gap par hai. Dono lamps ko cover karne wala switch dono ko flip karta hai, unke beech kuch nahi badalta.

### Brute force

Saare 2^n lamp patterns ka chance rakho. 60000 lamps par ye namumkin hai.

### Optimal

Dono siron par ek hamesha band lamp rakho. Tab har stretch ke theek 2 kinare hain. Linearity se expected kinare n+1 gaps ka jod hain. Kisi gap ke liye c un switches ki ginti hai jinka `left` uske theek baad ya `right` theek pehle hai. Odd hits ka chance (1 − (1 − 2c/m)^k)/2 hai. Inhe jodo aur 2 se bhaag do.

## Code likho

Input padho, `glowingStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:press-lamps-random-stretch-swi-run]]

Time complexity O(n log k + m) hai aur extra space O(n + m) hai.

Aam galti: k ko prime se modulo karna. Exponent har 998244352 par repeat hota hai, isliye fast power me k waisa hi do.

**Jab blocks pooche jaayein, unke kinare gino, ek-ek gap karke.**
