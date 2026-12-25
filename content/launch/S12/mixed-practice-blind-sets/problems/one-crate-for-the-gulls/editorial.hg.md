## Samasya

**Wo lots gino jinse ek crate hata kar baaki `m` se divide ho jaaye.**

```text
Input     Output
4 3       8
1 2 3 5
```

`1 2 3 5` aur `m` = 3 me chaar akele lots aur chaar lambe fair lots hain, kul 8.

## Samasya samjho

- Crate `c` hataana tab chalta hai jab lot ka total aur `c`, `m` se same remainder dein.
- To sawaal ye hai ki total ka remainder lot ke crates me hai ya nahi.
- Lot ek hi baar ginta hai.

> **Note:** Lot aur daale gaye crate ke pairs ginna aasaan hai, par wo poocha nahi gaya.

## Hal tak pahuncho

### Example 1: do crates, dono chalte hain

Wazan `2 5 2` aur `m` = 7 lo. Poore lot ka total 9 hai, remainder 2. Do crates ka remainder 2 hai, to do choices chalti hain, phir bhi lot ek baar ginta hai.

**Kyun ye example?** Isse wo double count dikhta hai jo har daale gaye crate par seedha jodne se hota hai.

### Brute force

Har start try karke badhao aur andar ke remainders ka set rakho. 100000 crates par ye 5 billion steps hai.

### Optimal

`P` ko `m` se modulo wale prefix sums maano. Position `j` ke baad se `r` tak ka lot fair hai jab `v = P[r] - P[j]`, `j` ke baad wale kisi crate ka remainder ho. Matlab `j`, `r` tak dikhe `v` remainder wale aakhri crate se pehle ho. Jab `v` remainder wala crate aaye, `v` ke liye ab tak ke saare prefix remainders ke counts ki copy save karo. Har end par har `v` ke liye `P[r] - v` wala saved count jodo. Ek start ka total ek hi hai, to `v` bhi ek, aur kuch do baar nahi ginta. Kharcha `n` guna `m` hai.

## Code likho

Input padho, `fairLots` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-crate-for-the-gulls-run]]

Time complexity O(n · m) hai aur extra space O(m²) hai.

Aam galti: saved counts me copy replace karne ke bajaye jodna, jisse lot har matching crate ke liye ek baar ginta hai.

**Har start ke liye poochho ki achha element hai ya nahi, aur aakhri occurrence se jawab do.**
