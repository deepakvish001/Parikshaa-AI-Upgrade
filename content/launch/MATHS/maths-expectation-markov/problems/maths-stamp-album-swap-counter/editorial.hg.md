## Samasya

**Spares ki badli ke saath album poora karne me average kitne packets lagenge, ye nikaalo.**

```text
Input     Output
4 2 0 0   911482886
```

Kuch paas na ho to pehla packet naya hai. Uske baad har packet (paas ke designs) / 4 chance se spare hota hai. Khatam states se peeche ki taraf E(i, j) bharne par chhapa hua residue milta hai.

## Samasya samjho

- Ek badli me d spares lagte hain aur sach me missing design milta hai.
- Jaise hi baaki badliyan album poora kar sakein, wo ruk jaati hai, to badli sirf aakhir me hoti hai.
- h aur r shuruaat batate hain.

> **Note:** Pahunchne wali states (i, j) me i ≤ n aur j, d × (n − i) se chhota hota hai.

## Hal tak pahuncho

### Example 1: do designs, ek badli me do spares

Khaali album se n = 2 aur d = 2 lo. Ek packet se pehla design milta hai. (1, 0) se packet 1/2 chance se naya ya spare hai. E(1, 1) = 1, kyunki dono natije khatam karte hain. To E(1, 0) = 1 + 1/2 = 3/2, aur total 5/2 hai.

**Kyun ye example?** Isme ek state hai jo har natije par khatam hoti hai aur ek jo nahi hoti.

### Brute force

Kaunse designs paas hain ye yaad rakhne par 2^n tak albums banti hain, aur bina store kiye counts par recursion bhi exponential hai. n = 1000 par dono fail hain.

### Optimal

Saare missing designs ek jaise hain, to sirf i (designs) aur j (spares) maayne rakhte hain. (i, j) se ek packet kharidte hain. i/n chance se wo spare hai, (i, j+1) milta hai, aur (n − i)/n chance se naya, (i+1, j) milta hai. Law of total expectation se E(i, j) = 1 + (i/n) E(i, j+1) + ((n − i)/n) E(i+1, j). i + floor(j/d) ≥ n hone par E 0 hai. Har step i + j badhata hai, to na cycle hai na equation solve karni. i = n − 1 se h tak chalo, aur har row me j = d(n − i) − 1 se 0 tak. Sirf pichhli row chahiye. Har division n se hai, to ek modular inverse kaafi hai.

## Code likho

Input padho, `expectedPackets` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-stamp-album-swap-counter-run]]

Time complexity O(n² · d) hai aur extra space O(n · d) hai.

Aam galti: d spares hote hi badli kar lena. Isse i jaldi badhta hai aur aage ke packets ke chances badal jaate hain.

**Jab har step state ko aage le jaata hai, to expected values aam DP ki tarah end se bharti hain.**
