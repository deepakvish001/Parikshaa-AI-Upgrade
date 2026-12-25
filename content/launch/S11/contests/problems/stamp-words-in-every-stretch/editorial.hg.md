## Samasya

**Wo alag shabd gino jo k letters ke har tukde ke andar hain.**

```text
Input    Output
6 4      6
abcabc
```

Shabd abc eent 1 aur 4 se shuru hota hai, to beech ka tukda bcab use chhod deta hai. Lambai 1 aur 2 ke chhe shabd teeno tukdon me hain.

## Samasya samjho

- Shabd poora tukde ke andar hona chahiye.
- Tukde `n - k + 1` hain.
- Har shabd ek baar ginta hai, chahe kitni baar aaye.

> **Note:** Agar koi shabd pakka hai, to uska har hissa bhi pakka hai.

## Hal tak pahuncho

### Example 1: beech me ek chauda gap

`ababbab` aur k = 4 lo. Shabd `aba` sirf jagah 3 par khatam hota hai, to jagah 2 se shuru hone wala tukda use chhod deta hai. Shabd `b` 2, 4, 5 aur 7 par khatam hota hai: gap zyada se zyada 2, to pakka hai.

**Kyun ye example?** Isse dikhta hai ki pehli aur aakhri jagah kaafi nahi, gaps bhi matter karte hain.

### Brute force

Har substring ko har tukde me check karo. 50000 letters me ek billion se zyada substrings hain.

### Optimal

Lambai `L` ka shabd jiske end `e1` se `et` tak hain, pakka hai jab `e1 ≤ k`, `et ≥ n - k + L` aur padosi ends ka har gap `k - L + 1` tak ho. Suffix automaton ke ek state ke saare shabdon ke end same hain, aur unki lambaiyan ek range hain. To har state apni lambai, `k - gap + 1` aur `et - n + k` me sabse chhote tak ki lambaiyan deta hai. Ends ka segment tree pehla, aakhri aur sabse chauda gap rakhta hai, aur suffix links ke upar merge karna kul O(n log n) hai.

## Code likho

Input padho, `countWords` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stamp-words-in-every-stretch-run]]

Time complexity O(n log n) hai aur extra space O(n log n) hai.

Aam galti: sirf gaps dekhna aur line ke dono sire bhoolna, ya merge me do hisson ke beech ka gap kho dena.

**"Har window me" matlab pehli jagah chhoti, aakhri jagah badi aur koi chauda gap nahi.**
