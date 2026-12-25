## Samasya

**Har costume ek allowed tailor ko do taaki finishing hours ka sum sabse chhota ho, aur wo sum aur aakhri hour batao.**

```text
Input   Output
4 3     5 2
2 1 2
1 1
1 1
2 2 3
```

Do costumes tailor 1 par atke hain. Baaki do apne-apne khaali tailor par ja sakte hain, to sum 1 + 2 + 1 + 1 = 5.

## Samasya samjho

- Sirf har tailor ke costumes ki ginti matter karti hai.
- `L` costumes wala tailor `L(L+1)/2` jodta hai.
- Har costume ka kam se kam ek tailor hai, to plan hamesha banta hai.

> **Note:** Har costume ke liye sabse kam busy tailor chunna aur peeche na dekhna baad wale costume ko phansa sakta hai.

## Hal tak pahuncho

### Example 1: ek khiskaya hua costume

Costume A tailor 1 ya 2 ko ja sakta hai, costume B sirf tailor 1 ko. A pehle tailor 1 ko gaya to B hour 2 tak rukega. A ko tailor 2 par le jao to hours 1 aur 1 hote hain.

**Kyun ye example?** Isse dikhta hai ki jis tailor ka load badhta hai wo naye costume se door ho sakta hai.

### Brute force

Har costume ke liye har tailor try karna costumes ki ginti ke power me badhta hai.

### Optimal

Loads jitne ho sake barabar hone chahiye, kyunki tailor par har agla costume pichhle se ek zyada mehenga hai. Ek costume jodo. Uske tailors se search karo, aur har tailor se uske costumes ke doosre tailors tak jao. Pahuncha hua har tailor path par khiska kar ek costume aur le sakta hai, beech walon ke load same rehte hain. Unme sabse chhota load chuno aur khisko. Iske baad koi chain sum kam nahi kar sakti.

## Code likho

Input padho, `totalWaiting` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tailors-total-waiting-hours-run]]

Time complexity O(n · (n + m + K)), K is the sum of t hai aur extra space O(n + m + K) hai.

Aam galti: sirf sabse bade load ko limit karna. Isse aakhri hour sahi aata hai, sum nahi.

**Purana kaam path par khiskao taaki sabse halka pahunch wala worker hi bhaari ho.**
