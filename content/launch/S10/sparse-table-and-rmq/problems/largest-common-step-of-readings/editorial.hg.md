## Samasya

**Har meter block ke liye sabse bada step batao jisse pehli reading se har reading likhi ja sake.**

```text
Input           Output
5 4             12
3 15 27 63 70   7
1 3             0
4 5             12
2 2
1 2
```

Block 3, 15, 27 me gaps 12 aur 12 hain, to step 12 hai. Block 63, 70 me ek hi gap hai, 7.

## Samasya samjho

- Step `d` tab chalta hai jab `d` block ke har `i` ke liye `a[i] - a[l]` ko divide kare.
- Barabar readings ka gap 0 hota hai, aur `gcd(0, 0)` 0 hai.

> **Note:** Har query me pehli reading badal jaati hai, isliye usse gaps pehle se store nahi ho sakte.

## Hal tak pahuncho

### Example 1: teen readings jo alag alag chaal se badhti hain

10, 28, 58 lo. Pehli reading se gaps 18 aur 48 hain, gcd 6. Padosi gaps 18 aur 30 hain, unka gcd bhi 6.

**Kyun ye example?** Gaps ke dono set alag numbers hain, phir bhi gcd ek hi hai.

### Brute force

Har query me poore block ka gcd nikaalo. 30000 meters ke 30000 blocks par ye karib 900 million steps hai.

### Optimal

Pehli reading se gaps padosi gaps ke jod hain, aur padosi gaps un gaps ke antar hain. Isliye dono set ka gcd same hai. Padosi gaps query par depend nahi karte. Unke gcd ki sparse table banao. Block `l..r` me gaps `l` se `r - 1` tak hain; unhe length `2^k` ke do blocks se dhak do. Overlap chalega, kyunki gcd do baar lene se kuch nahi badalta.

## Code likho

Input padho, `largestSteps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:largest-common-step-of-reading-run]]

Time complexity O(n log n + q) hai aur extra space O(n log n) hai.

Aam galti: `r - 1` ki jagah `r` tak gaps lena, jisse block ke bahar ka meter ghus jaata hai.

**Jab har query me shuruaat badle, to padosi differences dekho.**
