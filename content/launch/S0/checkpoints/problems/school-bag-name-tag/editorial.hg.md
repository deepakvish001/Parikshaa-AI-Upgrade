## Samasya

**Bag ka tag short code aur words wali line, dono me print karo.**

```text
Input    Output
7 B 23   7-B/23
         Class 7, Section B, Roll 23
```

Class 7, section B, roll 23 ke liye code `7-B/23` hai, aur doosri line har hisse ka naam leti hai.

## Samasya samjho

- `cls` dono lines me pehle aata hai.
- `sec` ek capital letter hai.
- `roll` jaisa hai waisa hi print hota hai, extra digit ke bina.

> **Note:** Short code me section se pehle `-` aur roll number se pehle `/` hota hai.

## Hal tak pahuncho

### Example 1: ek aur student

Class 4, section D, roll 31 ke liye pehli line `4-D/31` hai. Doosri line `Class 4, Section D, Roll 31` hai. Values dono me same hain, sirf aas paas ka text alag hai.

**Kyun ye example?** Isse dikhta hai ki same values do shakal me print ho sakti hain.

### Brute force

Har line ke chhote tukde ek ek karke jod sakte ho. Chalta hai, par har line seedha print karna chhota hai.

### Optimal

Line 1 me teeno values dash aur slash ke saath bina space ke print karo. Line 2 me `Class`, `Section` aur `Roll` words likho, har ek ke baad space, aur hisson ke beech comma aur space.

## Code likho

Input padho, `print` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:school-bag-name-tag-run]]

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: `print` ke commas ki wajah se dash aur slash ke aas paas space chhod dena.

**Space sirf wahin jahan sample me dikhe.**
