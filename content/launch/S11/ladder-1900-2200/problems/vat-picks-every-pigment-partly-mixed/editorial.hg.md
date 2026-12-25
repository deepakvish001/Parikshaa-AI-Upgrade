## Samasya

**Vats ke wo non-empty groups gino jinme har pigment kisi vat me ho aur kisi vat me na ho.**

```text
Input   Output
2 3     2
1 2 3
```

Vats 1, 2, 3 me jodi (1, 2) me dono pigments kahin hain aur kahin nahi. Teeno ka group bhi chalta hai. Ginti 2 hai.

## Samasya samjho

- Group positions ka set hai, to same mixtures alag groups dete hain.
- Saada paani, yaani number 0, ek normal vat hai.
- Ek akela vat kabhi nahi chalta, kyunki pigment usme ek saath present aur absent nahi ho sakta.

> **Note:** Ek non-empty group me "kisi me nahi" aur "sab me hai" ek saath kabhi nahi hote.

## Hal tak pahuncho

### Example 1: ek pigment, kai vats

`k = 1` aur vats 0, 0, 1 lo. Saare non-empty groups 7 hain. Bina pigment wale groups do 0 vats ke groups hain: 3. Jinme sab me pigment hai: 1. To 7 - 3 - 1 = 3.

**Kyun ye example?** Ek pigment par teeno states guna hone se pehle saaf dikhte hain.

### Brute force

Saare `2^n` groups try karo. 100000 vats par ye namumkin hai.

### Optimal

Har pigment ke liye indicator "sahi" = 1 minus "kisi vat me nahi" minus "har vat me hai". Ise saare pigments par guna karo. Har term kuch pigments ko absent ya present tay karta hai aur baaki free chhodta hai. Agar `c` vats us pattern me fit hain, to uske `2^c - 1` groups hain, aur fixed pigments visham hon to sign minus. Har mixture ke vats gino. Phir ek bit par todo: free table low half plus high half hai, aur dono halves fixed tables hain. Recurse karo. `3^k` leaves hain, lagbhag 1.6 million.

## Code likho

Input padho, `countPicks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:vat-picks-every-pigment-partly-run]]

Time complexity O(n + 3^k) hai aur extra space O(2^k) hai.

Aam galti: `2^c` lena aur khaali group hatana bhoolna, ya same mixtures ko ek vat maanna.

**Ek bit ke fail hone ke do tareeke us bit ko teen states dete hain, aur chhote `k` par `3^k` chhota hai.**
