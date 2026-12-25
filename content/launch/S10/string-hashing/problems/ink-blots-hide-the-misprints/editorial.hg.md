## Samasya

**Wo starts gino jahan width w ke zyada se zyada k dhabbe line aur proof ke saare farak chhupa dein.**

```text
Input          Output
12 4 1 2       3 1
newsnxxsnewt
news
```

Line `news` hai aur width 2 ka ek dhabba hai. Start 1 ko koi nahi chahiye, start 5 par do padosi farak hain, aur start 9 par ek. To jawab 3 hai aur pehla good start 1.

## Samasya samjho

- Dhabba line ki positions dhakta hai, chune hue letters nahi.
- Dhabba match karne wale letters bhi dhak sakta hai.
- `k` bahut chhota hai, lekin `n` aur `m` bade hain.

> **Note:** Sirf farak maayne rakhte hain, aur kisi start ka jawab pata chalne se pehle `k` se zyada kaam ki kudaan kabhi nahi hoti.

## Hal tak pahuncho

### Example 1: do farak jinhe do dhabbe chahiye

Proof ke letters `xtamx` ke upar line `stamp` rakho, width 3. Pehla farak position 1 par hai, to dhabba 1 se 3 dhakta hai. Agla position 5 par hai, uske bahar. `k = 1` me ye start fail hai, aur `k = 2` me good.

**Kyun ye example?** Galat letters sirf do hain, lekin ek dhabbe ke liye bahut door hain.

### Brute force

Har start ke liye saare `m` letters padho. `n = 100000` aur `m = 50000` par ye lagbhag 2.5 billion steps hain.

### Optimal

Pehla farak dhakna hi padega. Theek wahin se shuru dhabba sabse door pahunchta hai, isliye wo kabhi bura nahi. `w` positions chhodo aur agla farak dhoondo. Use paane ke liye proof aur line ke hashes se sabse lamba barabar hissa binary search karo. Agar `k` se zyada dhabbe chahiye, to start fail hai. Ek start `O(k log m)` leta hai. Bada prime modulus aur random base alag blocks ko alag rakhte hain.

## Code likho

Input padho, `blotMatches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ink-blots-hide-the-misprints-run]]

Time complexity O(n · k · log m) hai aur extra space O(n) hai.

Aam galti: kahin bhi `k · w` galat letters allow karna. Door wale letters ko alag dhabbe chahiye.

**Jab sirf kuch hi farak allowed hon, to ek se doosre par kudo.**
