## Samasya

**Limited stock wale stamp kismon se theek s banane ke tareeke gino.**

```text
Input   Output
4 6     4
1 2
2 2
3 1
4 1
```

Stamps 1 (do), 2 (do), 3 (ek) aur 4 (ek) se 6 banta hai 4+2, 4+1+1, 3+2+1 ya 2+2+1+1 se.

## Samasya samjho

- Ek tareeka batata hai ki har kism ke kitne stamps lage.
- Koi kism apne stock se aage nahi ja sakti.
- Same value wali kismein bhi alag kismein hain.

> **Note:** Stock sum jitna bada ho sakta hai, isliye stamps ki har ginti try karna mehenga hai.

## Hal tak pahuncho

### Example 1: do kismein aur chhota sum

1 rupaye ke stamps lo, stock 3, aur 2 rupaye ke, stock 2, aur s barabar 4. Tareeke: 2 ke do stamps; 2 ka ek aur 1 ke do. 1 ke chaar stamps mumkin nahi kyunki sirf 3 bache hain. Jawab 2 hai.

**Kyun ye example?** Stock theek ek tareeka hata deta hai jo endless drawer me chalta.

### Brute force

Har kism aur sum ke liye 0, 1, 2 aur zyada stamps ke purane counts jodo. 100 kismein, sum 10000 aur value 1 par ye kareeb 5 billion steps hai.

### Optimal

Kism judne par sum t ka naya count t, t - v, t - 2v waghera ke purane counts ka jod hai, c stamps tak. Ye v ki doori par hain, to pehle v ke steps par running total banao. Phir window t ke running total me se t - (c+1)v ka running total ghatane se milti hai. Har kism par sums ke ek-do pass lagte hain.

## Code likho

Input padho, `countPostage` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:post-counter-limited-stamp-she-run]]

Time complexity O(n · s) hai aur extra space O(s) hai.

Aam galti: window ki width c guna v lena. Window me c + 1 terms chahiye, zero stamp se c stamps tak.

**Limited coin, unlimited coin par ek sliding window hai.**
