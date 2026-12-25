## Samasya

**Wo pehla minute batao jab do periodic visits me zyada se zyada `d` ka fark ho.**

```text
Input        Output
1            16
2 7 5 10 1
```

Meena ki 16 wali aur Raju ki 15 wali visit me 1 ka fark hai. Isse pehle har jode me kam se kam 3 ka fark hai.

## Samasya samjho

- Meena ki visit `s + i·a` hai aur Raju ki `t + j·b`, jahan `i, j ≥ 0`.
- Handover ka minute dono me se bada wala hai.
- Jawab `10^18` ke paas ja sakta hai.

> **Note:** Rukne ki limit zyada se zyada 200 hai, periods se bahut chhoti.

## Hal tak pahuncho

### Example 1: do cycles jo khisakte rehte hain

`s = 0, a = 9, t = 4, b = 6, d = 1` lo. Common factor 3 hai, to fark modulo 3 me `-4` ke barabar hona chahiye: sirf `-1` chalta hai. `9i = 6j + 3` solve karne par `i = 1, j = 1`: visits 9 aur 10, handover 10 par.

**Kyun ye example?** Common factor ek jhatke me zyadatar fark hata deta hai.

### Brute force

Visit se visit kudo, hamesha pehle wale rider ko aage badhao. Periods billion ke paas hon to ek case me karib billion steps lag sakte hain.

### Optimal

`diff = x - y` fix karo. Tab `i·a ≡ t + diff - s (mod b)`. `g = gcd(a, b)` ho to solution tabhi hai jab `g` right side ko divide kare, isliye `diff` ko `g` ke step se chalao. `g` se divide karke, extended Euclid se mile `a/g` ke inverse se `i` modulo `b/g` fix hota hai. Use tab tak badhao jab tak `i ≥ 0` aur `j ≥ 0` na ho, yaani `i·a ≥ t + diff - s`. Baad wali visit `max(x, x - diff)` hai; saare farkon me sabse chhota rakho.

## Code likho

Input padho, `firstHandover` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-riders-first-parcel-handov-run]]

Time complexity O(q · (d + log a)) hai aur extra space O(1) hai.

Aam galti: `j` ko negative hone dena, ya pehle solution wale fark par ruk jaana.

**Chhoti tolerance ek meeting wale sawaal ko kuch exact congruences bana deti hai.**
