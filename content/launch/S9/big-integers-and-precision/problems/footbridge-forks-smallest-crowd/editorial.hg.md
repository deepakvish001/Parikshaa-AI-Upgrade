## Samasya

**Sabse chhoti bheed batao jo har fork par poore barabar groups me bante.**

```text
Input       Output
6           6
1 1 2 2 2
```

Gate se point 2 wala path bheed ko pehle 2 se aur phir 3 se baantta hai, to use 6 ka multiple chahiye. Doosre path ko sirf 2 ka multiple chahiye.

## Samasya samjho

- Point ke raaste utne hain jitne points ka wo parent hai.
- 0 ya 1 raaste wale point ko kuch nahi chahiye.
- Jawab saare paths ke products ka LCM hai.

> **Note:** Jo path baar-baar 2 me bantta hai wo 2 ka bahut bada power banata hai, isliye big number chahiye.

## Hal tak pahuncho

### Example 1: do level, alag counts

Gate 4 me bantta hai. Uska ek point 6 me aur doosra 9 me bantta hai. Paths ko `4 × 6 = 24` aur `4 × 9 = 36` chahiye. 24 aur 36 ka LCM 72 hai: 2 ka sabse bada power 3 hai, aur 3 ka 2.

**Kyun ye example?** Koi ek path kaafi nahi, aur seedha product bahut bada hai. Sirf har prime ka sabse bada power matter karta hai.

### Brute force

Har point ke upar ke saare counts multiply karo aur results ka LCM lo. Forks wale lambe corridor me ye bahut bade numbers par billions of steps hai.

### Optimal

Har count ko smallest-prime table se factorise karo. Tree par apne stack se chalo. Point par aate waqt uske primes `used` me jodo, `best` update karo, aur jaate waqt ghatao. Aakhir me har prime ko `best[p]` baar big number me multiply karo. Pehle chhote factors ko `10^9` tak ek number me jama karo, taaki big number ko kuch hazaar baar hi chhoona pade.

## Code likho

Input padho, `smallestCrowd` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:footbridge-forks-smallest-crow-run]]

Time complexity O(n log n + D^2 / 81), D is the number of digits hai aur extra space O(n) hai.

Aam galti: counts ka LCM lena, jo bhool jaata hai ki ek path ke do batware multiply hote hain.

**LCM matlab har prime ka sabse bada power; wapsi par undo karne se ek hi path ke powers rehte hain.**
