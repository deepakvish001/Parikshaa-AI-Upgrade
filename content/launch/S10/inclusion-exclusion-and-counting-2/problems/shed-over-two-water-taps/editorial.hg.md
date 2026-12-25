## Samasya

**a guna b shed ki wo positions gino jo kam se kam do nal dhakti hain.**

```text
Input       Output
4 3 2 2 3   3
2 2
3 2
3 3
```

Nalon ke pairs 2, 1 aur 2 positions dete hain, aur teeno nal 1 me aate hain. To jawab 5 - 2 · 1 = 3 hai.

## Samasya samjho

- Position shed ke neeche-baayein cell se tay hoti hai.
- Shed plot ke andar hi rehna chahiye.
- Nal 16 se zyada nahi.

> **Note:** Jawab billions me ho sakta hai, to 64-bit integers lo.

## Hal tak pahuncho

### Example 1: do paas paas nal

6 cells ki row lo, shed 3 chauda, aur nal columns 3 aur 4 me. Neeche-baayein columns 1 se 4 allowed hain. Nal 3 ko columns 1 se 3 chahiye, aur nal 4 ko 2 se 4. Overlap columns 2 aur 3 hai, to jawab 2 hai.

**Kyun ye example?** Ek nal positions ki poori range deta hai, aur pair unka overlap.

### Brute force

Har position try karke nal gino. 10^5 guna 10^5 plot me 10^10 positions hain.

### Optimal

Nal (x, y) ko dhakne wale neeche-baayein cells columns x - a + 1 se x aur rows y - b + 1 se y hain, plot tak kate hue. Nalon ka set in rectangles ke overlap se dhakta hai, jo ek aur rectangle hai aur chhote set se ek step me banta hai. m nal wali position size s ke C(m, s) sets me hoti hai. s ≥ 2 par weight (-1)^s · (s - 1) lo to har m ≥ 2 ka jod theek 1 aata hai, aur m < 2 ka kuch nahi.

## Code likho

Input padho, `countSpots` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shed-over-two-water-taps-run]]

Time complexity O(2^k) hai aur extra space O(2^k) hai.

Aam galti: sirf pairs jodna. Tab teen nal wali position teen baar ginti hai.

**"Kam se kam do" ke liye size s ka weight s - 1 hai, sign badalte hue.**
