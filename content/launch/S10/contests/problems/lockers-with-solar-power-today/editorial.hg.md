## Samasya

**Har din cables ka sabse sasta set batao jo har locker ko kisi solar locker se jode.**

```text
Input         Output
5 6 4         14
1 2 4         10
2 3 2         3
3 4 7         0
4 5 1
1 5 9
2 4 8
1 4
2 1 3
3 5 3 1
5 1 2 3 4 5
```

Sabse saste cables ka tree 14 ka hai. Har extra solar locker ek mehngi cable bacha deta hai.

## Samasya samjho

- Saare solar lockers ek hi locker jaise hain.
- Ek solar locker ho to jawab aam minimum spanning tree hai.
- Har agla solar locker us tree ki ek cable bachata hai.

> **Note:** Bachi hui cable aisi honi chahiye ki koi hissa solar locker ke bina na reh jaaye.

## Hal tak pahuncho

### Example 1: teen solar lockers wali line

Lockers 1 se 4 ek line me lo, costs 2, 8 aur 3, aur solar lockers 1, 2 aur 4. Tree 13 ka hai. 1 aur 2 ke beech sabse mehngi cable 2 ki hai, aur 2 aur 4 ke beech 8 ki. Bachat 10, to jawab 3.

**Kyun ye example?** Isse dikhta hai ki bachat jodi jodi se banti hai, koi bhi mehngi cables hata dene se nahi.

### Brute force

Har din solar lockers ko pehle jodo aur Kruskal dobara chalao. 20000 dino par ye bahut slow hai.

### Optimal

Kruskal ek baar chalao aur har group ke lockers ek linked line me rakho. Jab cost c ki cable do groups jode, ek line doosri ke baad lagao aur gap me c likho. Costs sirf badhti hain, to do jagahon ke beech ki sabse badi gap wahi cost hai jis par wo mile. Solar lockers ko ek kar dene par, jagah se sort kiye lockers ki har padosi jodi ke beech ki sabse badi gap bachti hai. Sparse table har maximum turant deta hai, aur jawab tree cost minus unka jod hai.

## Code likho

Input padho, `cableCosts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lockers-with-solar-power-today-run]]

Time complexity O(m log m + n log n + S log S), S is the sum of k hai aur extra space O(n log n) hai.

Aam galti: pehle solar locker se har doosre tak ki sabse mehngi cable lena, jisse ek cable do baar bach sakti hai.

**Merge ka kram path maximum ko range maximum bana deta hai.**
