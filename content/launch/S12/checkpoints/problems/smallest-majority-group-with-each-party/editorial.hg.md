## Samasya

**Har party ke liye batao ki use shaamil karne wale ruling group me kam se kam kitni parties hongi.**

```text
Input     Output
4         2 2 2 3
5 2 4 1
```

Kul 12 seats hain, to aadha 6 hai aur group ko 7 chahiye. Do sabse badi parties ke paas 9 hain, to sabse chhota ruling group 2 ka hai. 5, 4 aur 2 seats wali parties aisi jodi me aa sakti hain. 1 seat wali nahi aa sakti, to uska jawab 3 hai.

## Samasya samjho

- Group ke paas aadhe se strictly zyada seats chahiye, theek aadha kaafi nahi.
- Tumhari party group me zaroor rahegi; baaki members tum chun sakte ho.
- Jawab input ke order me print karne hain, sorted order me nahi.

> **Note:** Saari seats ka sum 10^11 tak ja sakta hai, isliye 64-bit integer chahiye.

## Hal tak pahuncho

### Example 1: chhe parties, barabari ke saath

Seats 7 4 4 4 2 1 lo. Total 22 hai, to group ko 12 chahiye. Do sabse badi se 11 banta hai, kam hai; teen se 15, to k = 3. 7 aur 4 seats wali parties ko 3 milta hai. 2 seats wali party 7 aur 4 ke saath 13 banati hai, to use 3 milta hai. 1 seat wali party se 12 banta hai, wo bhi kaafi hai.

**Kyun ye example?** Yahan sabse chhoti parties ko bhi k milta hai, to "top k ke bahar matlab k + 1" galat hai.

### Brute force

Parties ka har set try karo aur har member ke liye size likho. Ye 2^n sets hain, 20 parties ke baad bekaar. Har party ke liye alag greedy group banana O(n^2) hai, 100000 ke liye phir bhi slow.

### Optimal

Seats ko bade se chhote sort karo aur tab tak jodo jab tak sum aadha paar na kare; ginti ko k kaho. Kisi ruling group me k se kam parties nahi. Har party ko top k me joda ja sakta hai, to koi jawab k + 1 se bada nahi. Party top k me hai to jawab k. Warna use wala sabse accha k ka group top k - 1 aur ye party hai, to bas wo ek sum check karo.

## Code likho

Input padho, `smallestGroups` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:smallest-majority-group-with-e-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: theek aadhe ko majority maan lena, ya har chhoti party ko bina sum check kiye k + 1 de dena.

**Jab ek element zaroori ho, to group ki baaki jagah sabse bade elements se bharo.**
