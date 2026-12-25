## Samasya

**Kam se kam `k` zones se covered area, aur sabse badi depth batao.**

```text
Input     Output
4 3       1 3
0 0 3 3
2 1 5 4
2 2 4 5
6 0 7 2
```

Pehle teen zones me (2,2) se (3,3) wala square aata hai. Chautha zone door hai. To depth 3 theek 1 square par hai.

## Samasya samjho

- Zone un squares ko cover karta hai jinme `x1 ≤ x < x2` aur `y1 ≤ y < y2`, jahan `(x, y)` square ka neeche wala corner hai.
- Unit squares ke set ka area unki ginti hai.
- Coordinates zyada se zyada 1000 hain, par zones 40000 ho sakte hain.

> **Note:** Chhote coordinates ka matlab hai ki poora map karib das lakh cells ki table me aa jaata hai.

## Hal tak pahuncho

### Example 1: ek line par do overlap karte zones

Sirf ek row lo. Zones `[0,4)` aur `[2,6)` hain. Nishaan 0 aur 2 par +1, aur 4 aur 6 par -1 hain. Running sum 1,1,2,2,1,1,0 padhta hai.

**Kyun ye example?** Ek row se saaf dikhta hai ki nishaanon ka running sum hi depth hai.

### Brute force

Har zone ka har square rango. 40000 zones aur das lakh squares par ye 40 billion steps hai.

### Optimal

Ek row me columns `x1` se `x2-1` me 1 jodna, `x1` par +1 aur `x2` par -1 likhkar baad me running sum lene ke barabar hai. Do dimensions me yahi dono taraf karo, to chaar nishaan milte hain: +1, -1, -1, +1. Ye chaaron rectangle ke bahar ek doosre ko kaat dete hain aur andar 1 bante hain. Sums saare zones likhne ke baad le sakte ho, kyunki jod me kram se farak nahi padta. Phir kam se kam `k` depth wale cells gino aur maximum lo.

## Code likho

Input padho, `crowdedArea` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-post-zones-crowded-squar-run]]

Time complexity O(n + W · H) hai aur extra space O(W · H) hai.

Aam galti: `x2` ko bhi covered maan lena, jisse sirf chhoone wale zones overlap ginne lagte hain.

**Corners par nishaan lagao, phir ek baar jodo.**
