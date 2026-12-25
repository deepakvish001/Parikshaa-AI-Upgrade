## Samasya

**Orders ki sabse lambi lagatar run dhoondo jisme zyada se zyada ek seller ke k se zyada orders hon, aur wo pehli baar kahan se shuru hoti hai.**

```text
Input           Output
7 1             5 3
1 2 1 2 3 1 1
```

k = 1 hai, to 2 orders par hi seller heavy ho jaata hai. Position 3 se 7 me 1 2 3 1 1 hai, jahan sirf seller 1 heavy hai, to length 5 aur start 3 hai.

## Samasya samjho

- `seller[i]` aane ke kram me i-ve order ka seller hai.
- Run me theek `k` orders wala seller heavy nahi hai.
- Jawab me length aur 1-based start hai.

> **Note:** Agar koi run allowed hai, to uske andar ki har run bhi allowed hai, kyunki ginti sirf ghatti hai. Isliye left end ko kabhi peeche nahi le jaana padta.

## Hal tak pahuncho

### Example 1: do sellers jo dono chhoot chahte hain

k = 1 aur orders 4 4 6 6 4 lo. Window 4 4 6 tak badhti hai, seller 4 heavy hai. Chautha order seller 6 ko bhi heavy karta hai, to left se hatate hain jab tak seller 4 ka ek order na bache: 4 6 6. Aakhri order 4 ko phir heavy karta hai, to hatate hain jab tak sirf 6 6 4 bache. Sabse lambi run 3 orders ki thi aur position 1 se shuru hui.

**Kyun ye example?** Isse dikhta hai ki chhoot wala seller tay nahi hota. Current window me jo heavy hai wahi hai.

### Brute force

Har start aur end lo aur us run ke sellers dobara gino. 100000 orders me karib 5 billion runs banti hain, ginne se pehle hi bahut zyada.

### Optimal

Right end ko ek ek order aage badhao. Har seller ki ginti aur ek number `heavy` rakho. Jab ginti `k` se `k + 1` hoti hai, `heavy` me ek jodo. Jab tak `heavy` 2 hai, sabse left wala order hatao, aur jab wo seller `k + 1` se `k` par aaye to `heavy` se ek ghatao. Uske baad window yahan khatam hone wali sabse lambi allowed run hai. Best tabhi badlo jab run strictly lambi ho.

## Code likho

Input padho, `longestRun` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-order-run-one-bulk-sel-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: chhoot wale seller ko pehle se tay kar lena, jaise poore din ka sabse zyada aane wala seller.

**Window me sirf values nahi, niyam todne walon ko bhi gino.**
