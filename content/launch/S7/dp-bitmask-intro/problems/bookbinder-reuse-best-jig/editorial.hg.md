## Samasya

**Books ka wo order chuno jisse kul baandhne ka samay sabse kam ho.**

```text
Input   Output
2       13
10 8
0 5
1 0
```

Book 1 pehle 10 ki padti hai, aur uska template book 2 ko 3 minute kar deta hai. Doosra order 8 + 9 = 17 ka hai.

## Samasya samjho

- `take[i]` bina madad ke book `i` ka samay hai.
- `save[j][i]` wo bachat hai jo book `j` ka template book `i` par deta hai.
- Har book ke liye sirf ek, ab tak ka best template ginta hai.

> **Note:** Saare purane template rehte hain, to kya available hai ye sirf bandhi books ke set par depend karta hai.

## Hal tak pahuncho

### Example 1: ek madadgaar pehli book

12-12 minute ki 3 books lo. Book 2 ka template book 1 par 9 aur book 3 par 8 bachata hai. Book 2 se shuru karo: 12 minute, phir book 1 3 me aur book 3 4 me. Kul 19 hai, jabki bina madad ke 36.

**Kyun ye example?** Baad ki dono books same pehla template use karti hain, jo book se book wala raasta bata nahi sakta.

### Brute force

Books ka har order aazmao. Pandrah books ke karib 1.3 trillion order hain.

### Optimal

`dp[mask]` theek `mask` wali books baandhne ka sabse kam samay hai. Book `i` jodne ke liye `mask` ke `j` me sabse badi `save[j][i]` dhundo, khaali set ke liye 0. Phir `dp[mask | 1 << i]` ko `dp[mask] + take[i]` minus us bachat se sudhaaro. Jawab poore set ki value hai.

## Code likho

Input padho, `fastestBinding` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bookbinder-reuse-best-jig-run]]

Time complexity O(2^n · n^2) hai aur extra space O(2^n) hai.

Aam galti: state me "aakhri book" rakhna aur sirf uska template use karna. Wo alag sawaal hal karta hai aur bada samay deta hai.

**Poochho ki agli keemat asal me kis par tiki hai; yahan sirf set par.**
