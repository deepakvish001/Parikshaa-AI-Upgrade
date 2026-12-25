## Samasya

**Ek ya do roads band karo taaki sheher theek do hisson me bante aur dono ki bheed jitna ho sake barabar ho.**

```text
Input         Output
6 6           1
7 2 4 1 6 3
1 2
2 3
3 4
4 5
5 1
6 1
```

Sheher paanch ki ek ring hai, aur mohalla 6 ek akeli road par hai. 2-3 aur 5-1 band karne par 11 aur 12 hazaar bachte hain, aur 11.5 dono taraf ho nahi sakta.

## Samasya samjho

- Ek hi road kaafi hai agar wo do hisson ke beech akeli kadi ho.
- Aisi do roads teen hisse deti hain, jo allowed nahi.
- Jis sheher me har split ko teen roads chahiye, wahan jawab `-1` hai.

> **Note:** Hisson ka difference `|total - 2 · part|` hai, to kul logon ke aadhe ke sabse paas wala hissa jeetta hai.

## Hal tak pahuncho

### Example 1: ring jisme dono band roads tree me hain

Ring 1, 2, 3, 4 lo, log 1, 5, 4, 2. Total 12 hai. 1 se 2, 3, 4 chalo: tree roads ke neeche 11, 6 aur 2 log hain. Hissa 11 - 6 = 5 akela mohalla 2 hai. Hissa 6 aur 6 ekdum barabar hai, to jawab 0 hai.

**Kyun ye example?** Ring ki chaaron roads jodiyon me sheher ko baantti hain, to poori ring ek hi group hai.

### Brute force

Roads ki har jodi band karo aur hisse dekho. 50000 roads me ye ek billion se zyada jodiyan hain.

### Optimal

Depth-first walk tree lo. Uske bahar ki har road ko random 60-bit code do, aur har tree road ko un codes ka XOR jinke round trips use use karte hain. Code 0 ka matlab road akele sheher ko baantti hai. Barabar code wali do roads ko same round trips use karte hain, to wo milkar baantti hain. Ek group ki tree roads root ke ek hi raaste par hoti hain. Unme se do ke beech ka hissa do subtree sums ka difference hai. Har group ko sort karo aur two pointers se aadhe ke sabse paas wala difference lo.

## Code likho

Input padho, `fairestSplit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-rallies-kept-apart-run]]

Time complexity O(n + m · log m) hai aur extra space O(n + m) hai.

Aam galti: road number jaise chhote codes lena. Tab bina rishte wali roads ko bhi barabar code mil jaata hai.

**Barabar XOR codes wo jodiyan dete hain jo milkar kaatti hain, aur subtree sums batate hain ki kya kata.**
