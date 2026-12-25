## Samasya

**Nahar ke ped ko neeche jaane wale runs me aise kaato ki `g[bottom] + s[bottom] * w[top]` ka jod sabse kam ho.**

```text
Input         Output
5             36
1 1 2 2
10 2 3 1 4
5 1 2 3 1
50 4 10 1 6
```

Junction 1 wala run 2 se hokar 5 tak jaata hai. Junction 3 aur 4 apne alag runs hain.

## Samasya samjho

- Run sirf neeche jaata hai aur kabhi do me nahi baant-ta.
- Wo kisi bhi junction par ruk sakta hai, sirf sire par nahi.
- Keemat me top ke ghante aur bottom ka shed lagta hai.

> **Note:** Run ka top aur bottom keemat ke alag hisse dete hain, to neeche se koi greedy chunaav kaam nahi karta.

## Hal tak pahuncho

### Example 1: ek fork

Junction 1, junctions 2 aur 3 ko paani deta hai, dono sire hain jinke `dp = 8` aur `dp = 6` hain. 1 se 2 wala run 3 ko akela chhodta hai, to 2 ki line me 6 extra hai. 1 se 3 wale run me 8 extra hai. Sirf junction 1 wale run me 14 extra hai.

**Kyun ye example?** Isse wo latakte kharch dikhte hain jo har line ko saath rakhne hain.

### Brute force

Har top ke liye uske neeche ka har bottom try karo. Lambi nahar par ye lagbhag 450 million jode hain.

### Optimal

Maano `dp[v]`, v ke subtree ka kharch hai aur `S` uske children ke `dp` ka jod. Bottom u line `s[u] * x + g[u] + hanging` deta hai, jo `x = w[v]` par poochi jaati hai. Jab bottom child c me ho, to uski line c ke liye sahi thi, aur v par use `S - dp[c]` aur dena padta hai. To har child ke Li Chao tree me wo constant lazy tareeke se jodo. Phir children ke trees merge karo, v ki apni line intercept `g[v] + S` ke saath daalo, aur `w[v]` par poochho. Li Chao trees merge karne me ek hi range ke nodes judte hain aur doosri line dobara insert hoti hai.

## Code likho

Input padho, `desiltCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:canal-tree-tractor-run-split-run]]

Time complexity O(n log² W) at worst, O(n log W) amortized hai aur extra space O(n log W) hai.

Aam galti: har child se sirf uska best bottom upar bhejna.

**Jis tree DP me chunaav door ka descendant ho, wahan aksar lines ka ek merge hone wala set chahiye.**
