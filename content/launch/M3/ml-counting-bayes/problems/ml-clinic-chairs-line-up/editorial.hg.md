## Samasya

**`n` patients se `k` kursiyan bharne ke tareeke gino, ek baar order ke saath aur ek baar bina order ke.**

```text
Input   Output
3       60 10
5 3     4 4
4 1     0 0
2 3
```

5 patients aur 3 kursiyon ke liye line-ups 5 * 4 * 3 = 60 hain, aur teen logon ka har group usme 6 baar hai, isliye 10 groups hain.

## Samasya samjho

- Kursiyon par number hain, isliye do log jagah badal lein to naya line-up banta hai.
- Group mein sirf naam maayne rakhte hain.
- 0 kursiyon par dono jawab 1 hain, aur zyada kursiyon par dono 0.

> **Note:** In do gintiyon ko aksar permutations aur combinations kehte hain. Sawaal hamesha ek hi hai: kya order badalne se kuch naya banta hai?

## Hal tak pahuncho

### Example 1: chaar patients aur do kursiyan

Kursi 1 ke liye 4 choices aur kursi 2 ke liye 3, isliye 12 line-ups hain. Group {A, B} list mein AB aur BA ban kar do baar aata hai. Isliye 12 / 2 = 6 groups hain: AB, AC, AD, BC, BD, CD.

**Kyun ye example?** Ye itna chhota hai ki poora likha ja sakta hai, isliye division ko apni aankhon se check kar sakte ho.

### Brute force

Patients ko ek ek karke aane do. Naya patient bahar rehta hai ya jagah leta hai, aur ginti dono cases ka sum hai. Isme sirf jod aur chhote product hain, lagbhag `n * k` steps.

### Optimal

`k` kursiyon ke liye `n`, `n - 1`, aur aage multiply karo. Agar `k`, `n` se zyada hai, to ek factor 0 hota hai aur product apne aap 0 ho jaata hai. Orders ke liye 1 se `k` tak multiply karo, aur `//` se divide karo. Is division mein kabhi remainder nahi bachta.

## Code likho

Input padho, `seat_counts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) hai aur extra space O(1) hai.

Aam galti: Floats ya NumPy integers lena. Float lagbhag 16 digits rakhta hai aur 64 bit integer ghoom jaata hai, dono bina error ke.

**Pehle order ke saath gino, phir ek group ke orders se divide karo.**
