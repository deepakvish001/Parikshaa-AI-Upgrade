## Samasya

**Tree ke har section ke liye uske subtree ke saare numbers me consecutive ranges gino.**

```text
Input         Output
6             2 3 2 1 1 1
1 1 2 2 3
5 9 6 4 6 8
```

Sample 1 me section 2 ke paas 9, 4 aur 6 hain, to 3 ranges lagti hain. Root ke paas 4, 5, 6, 8 aur 9 hain. Number 5, 4 aur 6 ke beech ka gap bhar deta hai, to sirf `4-6` aur `8-9` bachte hain.

## Samasya samjho

- `num[i]` section `i` ki apni shelf ka ek number hai; collection me neeche ka sab kuch bhi aata hai.
- Ek number ki kai copies ek hi baar gini jaati hain.
- Range wahan khatam hoti hai jahan agla number nahi hai.

> **Note:** Parent ka number apne child se chhota hai, to section `n` se `1` tak chalne par har child apne parent se pehle poora ho jaata hai.

## Hal tak pahuncho

### Example 1: ek number jo gap bharta hai

Ek set lo jisme 2 aur 4 hain: do ranges. Ab 3 aata hai. Uske dono padosi maujood hain, to ginti 1 - 1 - 1 = -1 se badalti hai, aur ek range `2-4` bachti hai. Phir 9 aata hai jiska koi padosi nahi, to ginti wapas 2 ho jaati hai.

**Kyun ye example?** Ek insert ginti ko badha sakta hai, waisa hi rakh sakta hai ya ghata sakta hai, aur ye sirf do lookups se tay hota hai.

### Brute force

Har subtree ke numbers ikattha karo, sort karo aur breaks gino. 50000 sections ki chain me subtrees me kul karib 1.25 billion numbers hote hain, limit ke liye bahut zyada.

### Optimal

Section ka set uske children ke sets aur uske apne number ka union hai, isliye inme se sabse bada set dobara use karo aur baaki usme daalo. Daalne se pehle, agar child ka set bada ho to dono sets (aur unki ginti) swap karo. Numbers alag hon to chala hua number pehle se kam se kam do guna bade set me jaata hai, isliye wo karib 16 baar se zyada nahi chalta; repeat numbers se baad ka kaam sirf kam hota hai, aur kul O(n log n) rehta hai. Naya number `x` aate hi pehle apni alag range ginta hai, phir har maujood padosi `x - 1` ya `x + 1` usse jud kar ek range kam karta hai. Jo number pehle se hai wo kuch nahi badalta.

## Code likho

Input padho, `rangeCounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:catalogue-sections-number-rang-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sets swap karna par unki range ginti swap karna bhool jaana.

**Chhota bade me daalo, aur jawab ko har naye element ke padosiyon se theek karo.**
