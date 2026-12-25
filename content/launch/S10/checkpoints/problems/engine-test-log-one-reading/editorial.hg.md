## Samasya

**Log ke har hisse ke liye batao ki ek letter badalkar kya uska period p ban sakta hai.**

```text
Input       Output
9 3         YES
abcabcabd   YES
1 8 3       NO
1 9 3
1 9 2
```

Doosre sawaal me sirf second 6 aur 9 alag hain, aur second 9 ke baad koi saathi nahi, to use badalna safe hai.

## Samasya samjho

- Kharab second wo hai jiska letter p second baad wale letter se alag hai.
- Second j par badlaav sirf jode (j - p, j) aur (j, j + p) ko chhuta hai.
- Jab p hisse ki length se kam nahi to koi joda hi nahi.

> **Note:** Isliye kabhi bhi do se zyada kharab seconds theek nahi ho sakte.

## Hal tak pahuncho

### Example 1: beech me ek badlaav

`aabaa` lo aur p = 1. Second 2 aur 3 kharab hain. Wo p doori par hain, aur second 2 aur 4 par wahi letter `a` hai, to second 3 ko `a` karna kaam karta hai.

**Kyun ye example?** Ye wo case dikhata hai jahan ek badlaav do jode ek saath theek karta hai.

### Brute force

Har hisse par chalkar uske kharab seconds jodo. Limits par ye karib 4 · 10^9 comparisons hain.

### Optimal

Position i ke baad agla kharab second log ke i aur i + p par sabse lambe barabar tukde ko prefix hashes se binary search karke milta hai. Ye zyada se zyada teen baar karo. Koi kharab second nahi to haan. Ek, i, ho to haan agar i - p hisse se pehle ho ya i + 2p hisse ke baad. Do hon to tabhi haan jab wo i aur i + p hon aur i aur i + 2p ke letters barabar hon. Teen hon to nahi.

## Code likho

Input padho, `checkLog` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:engine-test-log-one-reading-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: har akele kharab second ko maan lena. `aaabbb` me ek hi kharab joda hai, par uske dono letters ke doosre saathi hain.

**Code likhne se pehle gino ki ek badlaav kitne jode chhu sakta hai.**
