## Samasya

**Kai slips ko unki dawaiyon mein kaise jodein, phir jo totals fit nahi hote unhe report aur theek karein?**

```text
Input      Output
1          0 20 35
3 2 50     1 0
10 20 30   0
0 2
-15 5
```

Dawa 0 ke liye 10 - 15 = -5 banta hai, jo kam wali list mein aata hai aur 0 rakha jaata hai; 30 + 5 = 35 fit hai.

## Samasya samjho

- Ek hi dawa kai slips mein aa sakti hai.
- Limits sirf ek baar, final total par lagti hain.
- Theek `0` ya `cap` wala total shelf ke andar hai.

> **Note:** dono lists theek karne se pehle ke totals batati hain.

## Hal tak pahuncho

### Example 1: ek busy dawa

4 strips aur `cap = 10` se shuru karo. Slips: -7, phir +12. Total 4 - 7 + 12 = 9 hai, to kuch theek nahi karna. Pehli slip ke baad hi kaat dete to 0 milta, phir 12, jo kat kar 10 hota, aur ye galat hai.

**Kyun ye example?** isse dikhta hai ki jodne aur clip karne ka order maayne rakhta hai.

### Brute force

Har slip ko loop mein Python list mein jodo, phir har value ko `min` aur `max` se clip karo. Ye sahi hai par loop Python mein chalta hai.

### Optimal

Pehle `stock` copy karo. `total[med] += qty` `total[med]` padhta hai, jodta hai aur wapas likhta hai, isliye repeat hone wali position par ek hi addition bachta hai. `np.add.at(total, med, qty)` har addition baari baari karta hai. Phir `np.flatnonzero(total < 0)` aur `np.flatnonzero(total > cap)` dono lists badhte order mein dete hain, aur `np.clip(total, 0, cap)` raat ka stock deta hai. Lists clip se pehle nikalni hain, kyunki baad mein bhara shelf aur zyada bhara shelf ek jaise dikhte hain.

## Code likho

Input padho, `close_shelf` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + k) hai aur extra space O(n) hai.

Aam galti: repeated indexes ke saath `+=` par bharosa karna; wo har wo test pass karta hai jisme koi dawa repeat nahi hoti.

**Repeated positions ke liye `np.add.at` chahiye.**
