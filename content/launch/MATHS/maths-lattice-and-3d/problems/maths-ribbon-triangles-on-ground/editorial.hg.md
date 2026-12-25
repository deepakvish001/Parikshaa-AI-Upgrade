## Samasya

**Khoonton ke wo triples gino jo ek line par nahi hain, modulo 10^9 + 7.**

```text
Input   Output
5 5     6768
```

5 by 5 ground par 36 khoonte, yaani 7140 triples. 240 rows ya columns par hain aur 132 slanted lines par, to 6768 bachte hain.

## Samasya samjho

- Khoonte 0 se n aur 0 se m tak ke har integer point par hain.
- Triple ke andar order matter nahi karta.
- n aur m million tak hain, to dono par loop namumkin hai.

> **Note:** Asli jawab me lagbhag 36 digits hain, isliye modulo 10^9 + 7 me kaam karo.

## Hal tak pahuncho

### Example 1: 3 by 2 ground

n = 3, m = 2 lo: 12 khoonte, 220 triples. 4 khoonton wali rows se 3·4 = 12, 3 khoonton wale columns se 4·1 = 4. Slanted: sirf difference (2,2) ke beech khoonta hai, 2 jagah, upar ya neeche, to 2·2 = 4. Jawab 220 − 20 = 200.

**Kyun ye example?** Isme har tarah ka kharab triple ek baar dikhta hai.

### Brute force

Har triple ko cross product se test karo. Aise lagbhag 10^35 triples hain.

### Optimal

Saare triples gino aur kharab ghatao. Rows (m+1)·C(n+1,3) dete hain aur columns (n+1)·C(m+1,3). Slanted kharab triple ke do end khoonte (dx,dy) door hain, dx, dy > 0, ya uska mirror, aur beech wale khoonte ke theek gcd(dx,dy) − 1 choices hain. gcd = Σ φ(d), d jo use divide kare, to gcd − 1 wahi jod d ≥ 2 par hai. Sums palto: har d ke liye dx = kd, to A(d) = Σ(n+1−kd) = s(n+1) − d·s(s+1)/2, jahan s = n//d, aur m ke liye B(d) waisa hi. Slanted jod Σ φ(d)·A(d)·B(d) hai, do directions ke liye double. φ ko min(n,m) tak sieve karo.

## Code likho

Input padho, `countRibbons` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-ribbon-triangles-on-grou-run]]

Time complexity O(min(n, m) + L log log L) with L = min(n, m) hai aur extra space O(L) hai.

Aam galti: doosri diagonal direction bhool jaana, ya C(pegs,3) me overflow.

**gcd ka jod φ ka jod ban jaata hai.**
