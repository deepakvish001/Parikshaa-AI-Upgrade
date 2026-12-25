## Samasya

**Wo substrings gino jo code hain jiske andar zyada se zyada G letters ka ek shor block hai.**

```text
Input      Output
abxcabbc   2
abc
2
```

`abxc` aur `abbc` dono me aage `ab` aur peeche `c` hai, beech me ek letter. Length 4 ya 5 ka koi aur substring aisa nahi.

## Samasya samjho

- Noisy read ki length `m + 1` aur `m + G` ke beech hai.
- Uska aage ka hissa `p` ke prefix se aur peeche ka hissa baaki `p` se milna chahiye.
- Positions ka har joda ek baar gina jaata hai, chahe kitne bhi cuts fit hon.

> **Note:** Dono hisson me kam se kam ek letter chahiye. Jis start par kuch match nahi, wo kabhi nahi chalta, chahe end poora code match kare.

## Hal tak pahuncho

### Example 1: ek hi letter baar baar

`t = aaaa`, `p = aaa` aur `G = 1` lo. Read ki length 4 hai. Head match 2 par aur tail match bhi 2 par capped hai, aur 2 + 2 kam se kam 3 hai, to wo ek substring ek baar gina jaata hai, haalanki do cuts use samjhate hain.

**Kyun ye example?** Repeat hone wale letters me ek substring par kai cuts fit hote hain, aur cuts ginne wali galti yahin hoti hai.

### Brute force

Har substring aur har cut try karke letters milao. 200000 letters par ye namumkin hai.

### Optimal

head[a] maano position a se `p` ke kitne letters milte hain, aur tail[b] b tak peeche se kitne, dono m - 1 par capped. k letters ke baad cut tabhi chalta hai jab m - tail, k se bada na ho aur k head se bada na ho. To koi cut theek tab hai jab head aur tail dono kam se kam 1 hon aur head + tail kam se kam m ho. Dono values Z-function se milti hain, strings par aur ulti strings par. Phir b ko left se right chalao, allowed starts ko head ke index wale Fenwick tree me rakho, aur head kam se kam m - tail wale gino.

## Code likho

Input padho, `countNoisy` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:scanner-code-with-one-noise-bu-run]]

Time complexity O((n + m) log m) hai aur extra space O(n + m) hai.

Aam galti: substrings ki jagah cuts ginna, ya ek hissa khaali rehne dena.

**"Koi cut hai" ko ek inequality me badlo, phir sweep se jodiyan gino.**
