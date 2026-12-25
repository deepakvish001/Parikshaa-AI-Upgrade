## Samasya

**Expression ki har bracketing ki value kram me likho, barabar wali bhi.**

```text
Input    Output
10-4*3   -2 18
```

10-4*3 me do tarah se brackets lagte hain, 18 aur -2 milte hain, -2 18 print hota hai.

## Samasya samjho

- Yahan `*` ki `+` aur `-` par aam priority nahi chalti.
- Har bracketing ki ek value hai, chahe do values barabar hon.
- Akele number ki ek hi value hai.

> **Note:** Kai numbers ka product 32-bit se bahar jata hai, isliye 64-bit type ya BigInt lo.

## Hal tak pahuncho

### Example 1: do minus wale teen numbers

9-5-1 lo. Pehla minus aakhir me lage to right hissa 5-1 yaani 4 hai aur value 5. Doosra aakhir me lage to left hissa 9-5 yaani 4 hai aur value 3. List 3 5 hai.

**Kyun ye example?** Wahi do signs do alag values dete hain, yaani kaam ka kram matter karta hai.

### Brute force

Operators ko har mumkin kram me lagao aur har alag bracketing yaad rakho. Das operators par tees lakh se zyada kram hain, aur kai wahi bracketing dobara dete hain.

### Optimal

Har bracketing me ek operator aakhir me lagta hai. Har operator ko ye role do. Uske left aur right ki values banao, phir har jodi jodo. Numbers ke har tukde ki list rakho, chhote se bade ki taraf, aur aakhri list sort karo.

## Code likho

Input padho, `allValues` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-fare-slip-all-brackets-run]]

Time complexity O(4^k / k^(1.5)) hai aur extra space O(4^k / k^(1.5)) hai.

Aam galti: set se barabar values hata dena, ya values ko int me overflow hone dena.

**Aakhri operator chuno, aur dono taraf usi sawal ki chhoti copy ban jati hain.**
