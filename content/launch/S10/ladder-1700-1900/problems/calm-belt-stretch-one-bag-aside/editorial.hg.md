## Samasya

**Wo stretches gino jo zyada se zyada ek bag side me rakhne par kaafi barabar ho jaate hain.**

```text
Input        Output
5 2          11
3 9 4 12 3
```

`3 9 4 12 3` aur `d = 2` me triple `3 9 4` 9 ke bina chalta hai, par `9 4 12` me koi ek bag hatana kaam nahi karta. To 11 stretches shaant hain.

## Samasya samjho

- Stretch saath-saath rakhe bags ka block hai.
- Bag side me rakhne se sirf ye badalta hai ki kin weights ko milaate hain.
- Ginti lagbhag 5 billion tak ja sakti hai, to 64 bits chahiye.

> **Note:** Shaant stretch ka har hissa shaant hai, kyunki wahi bag, ya koi nahi, side me rakh sakte hain.

## Hal tak pahuncho

### Example 1: odd bag halka hai

Weights 10, 1, 10 aur `d = 1` lo. Ek 10 hatane par 1 aur 10 bachte hain, jo kharab hai. 1 hatane par 10 aur 10, jo theek hai. Saare 6 stretches shaant hain.

**Kyun ye example?** Yahan sirf minimum hatana kaam karta hai, to sirf maximum dekhna galat hai.

### Brute force

Har stretch aur har hatane wala bag try karo. Lagbhag `n^4` steps lagte hain.

### Optimal

Shaant stretch ke hisse shaant hain, to sabse chhota sahi left end kabhi peechhe nahi jata, yaani two pointers. Window ko shaant karne ke liye sirf ek sabse bhaari ya ek sabse halka bag hatana faayda deta hai. To wo shaant hai agar `secondHeaviest - lightest ≤ d` ya `heaviest - secondLightest ≤ d`. Multiset, ya positions par tree jo dono taraf ke do extremes rakhe, ye chaar values deta hai. Har right end ke liye left ko tab tak badhao jab tak test pass na ho, aur window ki length jodo.

## Code likho

Input padho, `countCalm` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:calm-belt-stretch-one-bag-asid-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: maximum ki saari copies hata dena, ya ginti 32 bits me rakhna.

**Ek deletion allowed ho to har taraf ek ki jagah do best values rakho.**
