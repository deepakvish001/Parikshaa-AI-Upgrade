## Samasya

**Wo rings gino jinme padosi alag hon, aur ghumaye ya palte rings ek hi hon.**

```text
Input   Output
2       6
4 3     1
12 2
```

4 lanterns aur 3 colours me, do colours ko badal-badal kar 3 designs, aur teeno colours se 3 aur.

## Samasya samjho

- Poore ghere me padosi alag hain, aakhri aur pehla bhi.
- Har colour ka aana zaroori nahi.
- Ghumana aur palatna dono rings ko barabar banate hain.

> **Note:** Burnside lemma: designs ki ginti saari 2n symmetries par un colourings ka average hai jo wo rakhti hain.

## Hal tak pahuncho

### Example 1: chhe ka ring

n = 6 aur k = 2 me sirf do alternate colourings sahi hain. Even turns dono rakhte hain, odd turns kuch nahi, to turns se 6. Do aamne-saamne lanterns wale teen flips dono rakhte hain, 6 aur. Total 12, 12 se divide karke 1.

**Kyun ye example?** Isme dono tarah ki symmetry aur ginti wale flips dikhte hain.

### Brute force

Har colouring banao aur saari symmetries me normalise karo. Colourings karib k ki power n hain.

### Optimal

i steps ka turn g = gcd(i, n) lanterns ka block dohraata hai, to wo g wale ring ki sahi colourings rakhta hai, jo (k-1)^g plus ya minus (k-1) hain. Us g wale theek phi(n/g) turns hain. Do padosiyon ke beech se katne wala flip unhe barabar karta hai, to kuch nahi rakhta. Even n me do lanterns se jane wale n/2 flips n/2+1 ke path ki colourings k(k-1)^(n/2) rakhte hain. Sab jodo aur 2n ke inverse se multiply karo.

## Code likho

Input padho, `lanternRings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:glow-lantern-rings-no-twin-nei-run]]

Time complexity O(t · (sqrt n + d(n) · (log n + d(n)))) hai aur extra space O(d(n)) hai.

Aam galti: Aam necklaces wala flip formula lagana, jahan padosi barabar ho sakte hain.

**Burnside me colouring ka niyam badle to fixed colourings dobara gino.**
