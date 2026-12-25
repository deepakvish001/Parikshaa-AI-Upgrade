## Samasya

**Har job par kaunsa drum overwrite karna hai ye tay karo taaki colour bharne ka total daam sabse kam ho.**

```text
Input       Output
5 3         13
1 2 3 1 2
5 2 4
```

1, 2, phir 2 ki jagah 3, aur 2 ek baar aur bharna 5 + 2 + 4 + 2 = 13 hai.

## Samasya samjho

- Job free hai jab uska colour pehle se drum me ho.
- Daam bhare jaane wale colour ka hai, phenke wale ka nahi.
- Drums ka koi order nahi.

> **Note:** Sabse baad me chahiye wale colour ko hatane ka aam rule tab fail hota hai jab daam alag hon.

## Hal tak pahuncho

### Example 1: ek mehenga colour

Daam 100, 1, 1 aur jobs 1 2 3 2 3 2 1 me colour 1 ko hamesha ek drum me rakhna chahiye aur doosre drum ko 2 aur 3 me badalna chahiye.

**Kyun ye example?** Isse dikhta hai ki dobara bharne ka daam agle use se zyada matter karta hai.

### Brute force

Colours ke har pair ka best cost rakho. Pairs karib 10^10 ho sakte hain.

### Optimal

Job i ke baad ek drum me a[i] hai, to state doosra colour y hai. Lagataar same colour chhodo. p ke baad naya colour a aaye to a ke alawa har state y w[a] deta hai aur y rakhta hai. To sab states w[a] se badhte hain, state y = a hat jaata hai, aur state y = p purane y = a cost aur purane minimum plus w[a] me se chhota ban jaata hai. Wahi naya minimum bhi hai.

## Code likho

Input padho, `minInkCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-ink-drums-colour-change-co-run]]

Time complexity O(n + k) hai aur extra space O(k) hai.

Aam galti: greedy rule lagana, ya bhoolna ki state y = a ko naya job free milta hai.

**Jab lagbhag poori table ek jaise badle, to badlav ek hi baar store karo.**
