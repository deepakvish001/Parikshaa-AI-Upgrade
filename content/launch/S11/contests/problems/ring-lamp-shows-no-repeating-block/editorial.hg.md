## Samasya

**Length n ke safe gol patterns ki wo rotation classes gino jinme koi chhota repeating block nahi.**

```text
Input   Output
2       1
4       2
6
```

4 lamps ke 7 safe patterns hain. Unme se teen chhota block dohraate hain: sab off, `1010` aur `0101`. Baaki 4 `1000` ke rotations hain, ek show.

## Samasya samjho

- Ek pattern aur uske rotations ek hi show hain.
- Pheeka pattern wo hai jo ek chhota block kai baar likha hua hai.
- Jawab modulo 1000000007 chahiye, aur `n` 10^9 tak hai.

> **Note:** n bahut bada hai, to lamps par chal nahi sakte. Sirf n ke divisors matter karte hain.

## Hal tak pahuncho

### Example 1: nau lamp

9 lamps ke safe gol patterns L(9) = 76 hain. Length 1 ya 3 ka block dohraane wale L(3) = 4 hain. Bache 72, aur har show ke 9 rotations hain, to 8 shows.

**Kyun ye example?** Isme length 3 ka repeating block hota hai, to ghataana zaroori hai.

### Brute force

Saare 2^n patterns banao, n alag rotations wale safe rakho aur group karo. Ye sirf lagbhag 20 lamps tak chalta hai.

### Optimal

Length m ke safe gol patterns L(m) hain, jahan L(1) = 1, L(2) = 3 aur har agla term pichhle do ka jod hai. Har pattern ka ek sabse chhota block hota hai jiski length d, m ko divide karti hai. To L(m) divisors d par E(d) ka jod hai, jahan E(d) exact period d ginta hai. Möbius inversion se E(n) = Σ μ(k) L(n/k), k squarefree divisors. n ke primes trial division se nikaalo, har L fast doubling se, aur n ke inverse se guna karo.

## Code likho

Input padho, `countShows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ring-lamp-shows-no-repeating-b-run]]

Time complexity O(√n + d(n) · log n) per case hai aur extra space O(d(n)) hai.

Aam galti: L(n) ko n se bhaag dena, jo repeating patterns hone par galat hai.

**Pehle exact period wale gino, phir period se bhaag do.**
