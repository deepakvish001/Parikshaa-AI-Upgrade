## Samasya

**Sabse kam kharche wale stands chuno ki har sadak ka koi sira stand par ya uske bagal me ho.**

```text
Input     Output
4         1
9 9 1 9
1 2 3
```

Chauraaha 3 ka stand 1 rupaye ka hai aur 2, 3, 4 ko paas kar deta hai. Bachi sadak 1 se 2 chauraaha 2 se ho jaati hai.

## Samasya samjho

- Ek stand ek kadam door tak ki sadkein sambhalta hai.
- Chauraaha har pump se door reh sakta hai, agar uske saare padosi paas hon.
- Ek chauraahe par kharcha 0 hai.

> **Note:** Parent ka number chhota hai, to `n` se 1 tak chalne par children pehle aate hain.

## Hal tak pahuncho

### Example 1: paanch chauraahon ki line

Line 1-2-3-4-5 lo, saare kharche 1. Chauraaha 3 ka stand 2, 3, 4 ko paas karta hai. Sadak 1-2 aur 4-5 ka ek sira paas hai. To kharcha 1 hai, aur dono kinare door hain.

**Kyun ye example?** Isse dikhta hai ki har chauraahe ka paas hona zaroori nahi.

### Brute force

Saare `2^n` sets aazma kar check karo. 60000 chauraahon par ye namumkin hai.

### Optimal

`v` ke subtree ke chaar kharche rakho. **Stand**: har child stand, child se paas, ya parent se paas me se best le. **Child se paas** (bina stand): har child stand, child se paas, ya door le, aur kam se kam ek stand le; sabse sasta upgrade jodo. **Sirf parent se paas**: har child child se paas ya door le. **Door**: har child apne child se paas hona chahiye. Root stand, child se paas aur door me se best leta hai.

## Code likho

Input padho, `cheapestStands` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:air-pump-stands-near-roads-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: har chauraahe ko paas maangna. Wo doosra sawaal hai aur zyada kharcha deta hai.

**Jab niyam edges par ho, to poochho ki vertex states ke kaun se jode saath aa sakte hain.**
