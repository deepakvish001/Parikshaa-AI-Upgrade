## Samasya

**n cells tak wale har box ke lit cells jodo.**

```text
Input   Output
5       49
```

n = 5 par ek line wale boxes kul 43 cells lit karte hain. 1 × 2 × 2 ke teen orders me har box 2 cells lit karta hai, kyunki laser beech me do deewarein ek saath paar karti hai. Total 49.

## Samasya samjho

- Box aur uske ghumaye hue copies alag boxes hain.
- Do ya teen deewarein ek hi pal me paar hon to sirf ek naya cell milta hai.
- Jawab ko 64 bits chahiye.

> **Note:** Ek box me `a + b + c - gcd(a,b) - gcd(b,c) - gcd(a,c) + gcd(a,b,c)` cells lit hote hain, yani deewar paar karne ke alag-alag moments.

## Hal tak pahuncho

### Example 1: side 2 ka cube

Box 2 × 2 × 2 lo. Sides ka sum 6 hai. Har pair ka gcd 2 hai, to 6 ghatao. Teeno sides ka gcd 2 hai, to 2 jodo. Laser 2 cells lit karti hai: pehla cube aur aakhri cube, jo centre par milte hain.

**Kyun ye example?** Yahan formula ke saaton hisse kaam aate hain, aur picture aasani se check hoti hai.

### Brute force

Har box banane me karib n · ln² n / 2 boxes hain, n = 10^9 par 10^11 se zyada.

### Optimal

Har gcd ko uske divisors ke `φ(g)` ka sum likho. Agar g do sides ko divide karta hai to use bahar nikaalo: product ki limit `n / g²` ho jaati hai. Teen sides ke liye `n / g³`. To sirf T(m) chahiye, yani product m tak wale triples ki ginti. Sorted triples a ≤ b ≤ c gino: a cube root tak, b m / a ke square root tak, aur c ek range hai. Wahi loop sides ka sum bhi deta hai.

## Code likho

Input padho, `litCells` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:laser-through-crystal-boxes-run]]

Time complexity O(n^(2/3)) hai aur extra space O(√n) hai.

Aam galti: pair ke liye `n / g` lena, jabki g product se do baar nikalta hai.

**gcd ko totients me badlo, to product ki limit g ki sahi power se chhoti ho jaati hai.**
