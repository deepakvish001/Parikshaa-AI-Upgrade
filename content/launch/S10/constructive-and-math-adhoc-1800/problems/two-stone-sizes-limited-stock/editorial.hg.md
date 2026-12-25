## Samasya

**Har load ke liye do wazan ke baat, kisi bhi palde par aur stock ke andar, sabse kam kitne lagenge ye gino.**

```text
Input        Output
4 5 8 3 2    2 3 3 -1
3 21 11 40
```

11 kilo jodne se nahi banta, par 8 ke do baat aur saamne 5 ka ek, teen baat me deta hai.

## Samasya samjho

- Sabzi ke saath wala baat apna wazan ghatata hai.
- Har dibbe ki apni had hai.
- Har load bhare dibbon se shuru hota hai.

> **Note:** Bhaari baat wali greedy fail hoti hai, kyunki galat palde par ek bhaari baat kai halke bacha sakta hai.

## Hal tak pahuncho

### Example 1: limit jo jawab ko best se door dhakelti hai

a = 3, b = 10 aur load 20 kilo lo. 10 ke do baat se ho jaata hai. Agar 10 ka sirf ek baat ho, to wo lagane par 10 bachta hai, jo 3 ke baat se nahi banta. Agla chunav hai 3 ke das baat aur saamne 10 ka ek, kyunki 30 - 10 = 20. Ye 11 baat hain, aur p kam se kam 10 hona chahiye. 3 ke baat kam hon to jawab -1 hai.

**Kyun ye example?** Isse dikhta hai ki limit jawab ko solutions ki line par bahut door le ja sakti hai.

### Brute force

-p se p tak pehle baat ki har ginti try karo. p arab tak aur kai kharidaar ho to ye namumkin hai.

### Optimal

g, a aur b ka gcd ho. g agar w ko divide na kare to -1. Warna x modulo b/g tay hai, jo extended Euclid se ek hi baar milta hai. x aur y = (w-ax)/b ki limits x ka ek interval deti hain. Cost x ka convex function hai jo seedhe tukdon se bana hai aur 0 aur w/a par mudta hai. Allowed points par iski sabse chhoti value kisi mod ke paas ya interval ke sire par hai, to wahi chhe test karo.

## Code likho

Input padho, `stonesNeeded` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-stone-sizes-limited-stock-run]]

Time complexity O(n + log a) hai aur extra space O(n) hai.

Aam galti: Sabzi ke saath baat rakhna bhool jaana.

**Arithmetic progression par convex cost ho to sirf mod aur sire dekho.**
