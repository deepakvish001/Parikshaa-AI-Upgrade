## Samasya

**n beads ki wo lines gino jinme k padosi beads ke levels strictly chadhte na hon.**

```text
Input   Output
3 3 3   62
2 1 1
```

3 beads ki 64 lines me se sirf levels 1, 2, 3 wali 2 lines tootti hain, to 62 bachti hain.

## Samasya samjho

- `c_i` level i ke shades ki ginti hai, aur shades chadhai ka niyam nahi badalte.
- `k`, `n` ya `m` se bada ho sakta hai; tab koi strand nahi tootta.
- `c_i` prime se bada ho sakta hai.

> **Note:** Barabar level ke beads chadhai rok dete hain.

## Hal tak pahuncho

### Example 1: do levels, ek ek shade, k = 2, n = 3

Chadhte strands ki gintiyan 1, 2, 1 hain. Signed series 1 - 2x + x² hai, aur iska inverse 1 + 2x + 3x² + 4x³ hai. Jawab 4 hai: levels 111, 211, 221 aur 222.

**Kyun ye example?** k = 2 ho to achhe strands kabhi nahi chadhte, to unhe likh sakte ho.

### Brute force

Bead by bead chalo aur aakhri level aur chadhai ki length yaad rakho. Ye bahut zyada states hain.

### Optimal

S ko achhe strands ki series maano. Achhe strand ke aage length j ka chadhta block rakho. Hume aise signs chahiye ki khaali strand ke siwa sab kat jaaye. j = 0, k, 2k, ... par + aur j = 1, k + 1, ... par - lo. Jude hue strand ki pehli chadhai dekho: cut ko agli kaam wali length par le jaane se ek plus ek minus se jodi banata hai. To S guna signed series 1 hai. Chadhte blocks ki gintiyan (1 + c_i x) ke product ke coefficients hain, jo divide and conquer se milte hain, phir ek inverse S deta hai.

## Code likho

Input padho, `countStrands` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bead-strand-no-hard-climb-run]]

Time complexity O(m log² m + n log n) hai aur extra space O(n + m) hai.

Aam galti: sirf length k ka term lena. Lambi chadhai me kai chhoti chadhaiyan ek dusre par chadhi hoti hain.

**Jab bure patterns overlap karte hain, to signed blocks dhoondo aur 1 ko unki series se bhaag do.**
