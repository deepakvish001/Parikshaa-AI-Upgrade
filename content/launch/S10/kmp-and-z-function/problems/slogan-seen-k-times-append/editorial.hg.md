## Samasya

**`t` ke aakhir me kam se kam letters jodo taaki `p` kam se kam `k` baar aaye.**

```text
Input   Output
3       6
xxab
abab
```

Strip `xxab` `abab` ke aadhe hisse par khatam hoti hai. Do letters use poora karte hain, aur har agli copy pichhli ke 2 letters share karti hai, to total 2 + 2 + 2 hai.

## Samasya samjho

- `t` ke andar pehle se maujood appearances bhi `k` me gine jaate hain.
- Appearances letters share kar sakti hain, purani aur nayi dono.
- `k` bahut bada hai, to copies ek ek karke nahi banayi ja sakti.

> **Note:** Jawab lagbhag 10^14 tak ja sakta hai, to 64-bit number use karo.

## Hal tak pahuncho

### Example 1: aisa slogan jiska end uska start bhi hai

`t = qab`, `p = aba`, `k = 3` lo. Abhi kuch nahi dikha aur end `ab` 2 letters se milta hai. Ek letter pehli copy poori karta hai. `aba` ka border `a` hai, to har agli copy 2 ki hai. Total 1 + 2 + 2 = 5.

**Kyun ye example?** Slogan repeat hone wale blocks se nahi bana, phir bhi uski copies overlap karti hain.

### Brute force

0, 1, 2 aur zyada letters jodne ke saare tarike try karo aur har baar appearances gino. Ye exponentially badhta hai aur lagbhag 20 letters ke baad namumkin hai.

### Optimal

`t` par KMP chalao. Wo appearances ginta hai aur `t` ka wo sabse lamba end chhodta hai jo `p` ka proper start hai, maano `j` letters. Agar pehle se `k` hain to jawab 0. Warna pehle naye appearance ko `m - j` letters chahiye. Poore `p` ke baad sabse lamba reuse hone wala hissa uska sabse lamba border `b` hai, to baaki har appearance ko `m - b` letters chahiye. Loop ke bajaye multiply karo.

## Code likho

Input padho, `lettersToAdd` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:slogan-seen-k-times-append-run]]

Time complexity O(n + m) hai aur extra space O(m) hai.

Aam galti: har extra copy ke liye `m` letters jodna, ya match ke baad KMP state ko 0 kar dena.

**KMP state batati hai kya pehle se type hai; sabse lamba border batata hai agli copy kya dobara use karegi.**
