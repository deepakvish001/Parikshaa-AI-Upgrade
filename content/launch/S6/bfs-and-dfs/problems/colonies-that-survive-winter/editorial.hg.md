## Samasya

**Kaafi anaaj wali colonies aur unke nests gino.**

```text
Input          Output
6 3 5          2 4
9 2 4 3 3 10
1 2
2 3
4 5
```

Pehli colony ke paas 3 nests ke liye 9 + 2 + 4 = 15 daane hain, bilkul kaafi. Doosri ke paas 2 nests ke liye 6, kam. Nest 6 akela kaafi hai.

## Samasya samjho

- Colony nests ka ek connected group hai.
- Anaaj baanta jaata hai, to sirf colony ka total matter karta hai.
- Theek need guna size wali colony bachti hai.

> **Note:** 60000 nests aur har ek par 10^9 daane ho to total 6 × 10^13 tak jaata hai.

## Hal tak pahuncho

### Example 1: baant ne wali chain

need = 4, daane 1, 8, 3 aur chain 1-2-3 lo. Colony ke paas 3 nests ke liye 12 daane hain, to bachti hai, chahe nest 1 aur 3 gareeb hon.

**Kyun ye example?** Isse dikhta hai ki ek ameer nest padosiyon ko bacha sakta hai, aur jaanch poori colony par hoti hai.

### Brute force

Har nest ko label do aur har trail par chhota label copy karo jab tak kuch badle. Lambi chains ke liye bahut slow.

### Optimal

Nests par loop karo. Har naye nest se uski colony stack se ghoomo aur daane aur nests jodo. Stack khaali ho to daane ko need guna nests se milaao, aur dono jawab badhao.

## Code likho

Input padho, `winterSurvivors` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:colonies-that-survive-winter-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: colony aadhi ghoomi ho tabhi jaanch lena, ya 32-bit total rakhna.

**Har group ki ek search aur chalta total, group ke baare me koi bhi sawaal hal kar deta hai.**
