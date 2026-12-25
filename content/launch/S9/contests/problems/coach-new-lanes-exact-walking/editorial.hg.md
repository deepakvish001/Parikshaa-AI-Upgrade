## Samasya

**Har athlete ko nayi lane do taaki total chalna theek s ho.**

```text
Input   Output
9 38    9 8 7 5 4 6 3 2 1
```

Sample 1 me bahar ke jode 16, 12 aur 8 lane-width chalte hain, aur padosiyon ka ek chhota swap aakhri 2 jodta hai.

## Samasya samjho

- `p` me har lane ek baar aani chahiye.
- Chalna dooriyon ka jod hai, dono dishaon me.
- Jab koi total `s` ke barabar nahi ho sakta, jawab `-1` hai.

> **Note:** Disha wale moves `p[i] - i` ka jod 0 hota hai. Yaani daayein wale moves baayein wale ke barabar hain, aur total chalna even hai.

## Hal tak pahuncho

### Example 1: chhe lanes aur total 14

6 lanes aur s = 14 lo, to 7 daayein jaana hai. Lanes 1 aur 6 swap karke 5 milta hai. Ab 2 bacha. Lanes 2 aur 4 swap karke 2. Result 6 4 3 2 5 1 hai.

**Kyun ye example?** Isme ek poora swap aur ek chhota swap chahiye, yahi poora tareeka hai.

### Brute force

Lanes ka har order try karke chalna jodo. 100000 lanes par orders ginti se bahar hain.

### Optimal

Daayein jaane wala athlete lanes ke beech ke kuch gaps paar karta hai. Gap i ko har disha me zyada se zyada min(i, n-i) athletes paar kar sakte hain, to total zyada se zyada floor(n·n/2) hai. Siron ko swap karne se wo milta hai. Isliye bahar se andar chalo aur lane i ko lane i + step se swap karo, jahan step bache hue aur mirror lane ki doori me se chhota hai.

## Code likho

Input padho, `newLanes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:coach-new-lanes-exact-walking-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: pehle bade jode par ruk jaana, chhota swap use na karna.

**Pehle pata karo kaunse totals mumkin hain, phir ek banao.**
