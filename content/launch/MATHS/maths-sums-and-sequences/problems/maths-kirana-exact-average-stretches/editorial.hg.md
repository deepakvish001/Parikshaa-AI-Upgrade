## Samasya

**Lagataar dino ke un stretches ko gino jinka average theek `p/q` hai.**

```text
Input       Output
5 5 2       3
2 3 1 4 5
```

Target 2.5 packet hai. (2, 3) ka total 2 dino me 5, (1, 4) ka 2 dino me 5, aur (2, 3, 1, 4) ka 4 dino me 10 hai.

## Samasya samjho

- Stretch pehle aur aakhri din se tay hota hai, isliye kul `n(n+1)/2` stretches hain.
- `p/q` fraction ho sakta hai, isliye bina divide kiye compare karo.
- Jawab karib 5 billion tak ja sakta hai.

> **Note:** Decimals se average check karna risky hai: chhoti rounding error se do barabar totals alag dikhte hain.

## Hal tak pahuncho

### Example 1: dedh ka target

`p/q = 3/2` aur din 1, 2, 2 lo. Nayi values `2a - 3` hain -1, 1, 1. Running totals 0, -1, 0, 1 hain. Sirf do zero barabar hain, to ek hi stretch hai: din (1, 2).

**Kyun ye example?** Is example se dikhta hai ki fraction wala target sirf poore numbers se zero total ban jaata hai.

### Brute force

Har shuru wale din se stretch ko din din badhao aur `total * q == p * days` dekho. 100000 dino par ye karib 5 billion checks hain, bahut slow.

### Optimal

Average `p/q` hone ka matlab `q * total = p * days`, yaani `q * a[i] - p` ka sum 0 hona. Stretch ka sum uske ant ka running total minus uske pehle ka running total hai. To ye 0 tabhi hai jab dono totals barabar hon. Ek baar chalo, har total par pehle ke barabar totals ki ginti jodo, phir use record karo. Total 0 ko ek baar pehle se record rakho, un stretches ke liye jo pehle din se shuru hote hain. Numbers `10^11` se kam rehte hain, to 64-bit integers exact hain.

## Code likho

Input padho, `countStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-kirana-exact-average-str-run]]

Time complexity O(n) with a hash map, O(n log n) by sorting hai aur extra space O(n) hai.

Aam galti: pehle `p` ko `q` se divide kar dena. Integer division fraction kho deta hai, aur floating point barabar totals ko alag bana deta hai.

**Target ko har value ke andar le jao, to "average p/q hai" ban jaata hai "sum zero hai".**
