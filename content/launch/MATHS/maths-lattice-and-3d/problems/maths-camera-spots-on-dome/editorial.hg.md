## Samasya

**Radius R ke sphere ke wo integer points gino jinki height diye band me hai.**

```text
Input   Output
3 3     30
-3 3    8
0 1     1
3 3
```

R = 3 par layers 0, 1, 2, 3 me 4, 4, 8 aur 1 points hain, aur 0 ke neeche wali layers unka mirror hain, to poore sphere par 30.

## Samasya samjho

- Sirf theek dome par wale points gine jaate hain.
- Height negative bhi ho sakti hai.
- R fixed hai, band badalta hai.

> **Note:** R² 32 bits se bada hai, par uski zarurat hi nahi: sirf R - z aur R + z factor hote hain.

## Hal tak pahuncho

### Example 1: radius 5 ke dome ki ek layer

Height 3 par circle x² + y² = 16 hai, (5-3)(5+3) = 2·8 se. Ye poora prime 2 hai, to 4 pairs hain: (±4, 0) aur (0, ±4).

**Kyun ye example?** Dono factors me prime 2 common hai, aur uski powers jodni padti hain.

### Brute force

Har height par har x try karke square jaancho. Ek sawaal ke liye karib R² = 9·10^10 steps.

### Optimal

Layer z me x² + y² = (R-z)(R+z) wale pairs hain. 2R tak smallest prime factor table dono hisson ko kuch steps me factor karti hai. Barabar primes ke exponents jodo, phir do squares wali ginti lagao. Layer -z, layer z jaisi hai. Saari layers par prefix sums har band O(1) me dete hain.

## Code likho

Input padho, `countSpots` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-camera-spots-on-dome-run]]

Time complexity O(R log R + q) hai aur extra space O(R) hai.

Aam galti: formula har factor par alag lagana, ya poles par 4 points ginna.

**Sphere ko circles me kaato, aur circles ko prime factors se gino.**
