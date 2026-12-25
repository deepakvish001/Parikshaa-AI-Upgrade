## Samasya

**Zyada se zyada ek height badlo taaki kul upar ki chadhai sabse kam ho.**

```text
Input        Output
5            4
3 5 12 4 6
```

Steps 2, 7, 0 aur 2 chadhte hain, kul 11. Marker 3 heights 5 aur 4 ke beech hai. Use 5 karne se 7 wali chadhai hat jaati hai, aur koi nayi chadhai nahi banti.

## Samasya samjho

- Sirf upar jaane wale steps ka kharch hota hai.
- Marker `i` badalne se sirf usse pehle wala aur baad wala step badalta hai.
- Pehle aur aakhri marker ke paas sirf ek-ek step hai.

> **Note:** Kuch na badalna bhi allowed hai, to bachat kabhi negative nahi hoti.

## Hal tak pahuncho

### Example 1: ek gehra gadda

Heights 6, 6, 1, 7 lo. Chadhai 6 hai, poori gadde se bahar nikalne me. Gadde ke padosi 6 aur 7 hain, to best beech wali height par bhi 1 chadhna padega. Bachat 5 hai aur jawab 1.

**Kyun ye example?** Yahan best badlav ek neeche wale marker par hai, sabse unche par nahi. Isse dikhta hai ki har marker try karna padega.

### Brute force

Har marker par kai heights try karo aur har baar poora raasta jodo. 100000 markers par ye kam se kam 10^10 operations hai.

### Optimal

Chadhai ek baar jodo. Padosi `a` aur `b` wale beech ke marker ke liye dono steps kam se kam `max(0, b - a)` ke honge, aur unke beech ki height ye deti hai. Sire wale marker ka ek step 0 ho sakta hai. Marker ki bachat uska purana kharch minus ye best kharch hai. Sabse badi bachat total se ghata do.

## Code likho

Input padho, `minClimb` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-mound-on-elephant-trail-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: sirf sabse uncha marker ya sabse bada step try karna, dono sire chhodna, ya total 32 bits me rakhna.

**Ek badlav sirf padosi terms ko hilata hai, to har badlav ka daam unhi terms se nikaalo.**
