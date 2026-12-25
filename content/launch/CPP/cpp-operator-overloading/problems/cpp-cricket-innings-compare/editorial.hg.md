## Samasya

**`<` aur `==` ko kaise sikhayein ki behtar innings kya hai?**

```text
Input   Output
4       better no
30 20   worse no
45 40   same no
12 10   best 2
45 40
```

Innings 2 runs se innings 1 se behtar hai, innings 3 kharab hai, aur innings 4 innings 2 jaisi hi hai.

## Samasya samjho

- Zyada runs behtar hain, chahe kitni bhi balls lagi hon.
- Runs barabar hon to kam balls behtar hain.

> **Note:** best tabhi badalti hai jab nayi behtar ho, to tie par pehli wali rehti hai.

## Hal tak pahuncho

### Example 1: barabar runs wali do innings

12 balls mein 18 ko best lo, phir 9 balls mein 18. Runs barabar hain, to balls faisla karti hain: `best < cur` poochhta hai kya 12 > 9, jo true hai. Nayi wali behtar hai. Wo pehli ke barabar nahi, kyunki balls alag hain.

**Kyun ye example?** yahan `<` aur `==` dono ko doosra field dekhna padta hai.

### Brute force

Har innings se pehle saari purani innings mein best dhoondho. 2000 innings par ye lagbhag bees lakh comparisons hain, jabki ek variable yaad rakh sakta hai.

### Optimal

`a < b`, `operator<` ki call ban jaata hai. Pehle runs compare karo; alag hon to faisla ho gaya. Warna zyada balls wala chhota hai. `operator==` ko dono fields barabar chahiye. Dono `const` references lete hain, kyunki compare karne se kuch nahi badalna chahiye.

## Code likho

Ek `Innings` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: dono tests ko `||` se jodna; phir `a < b` aur `b < a` dono true ho sakte hain.

**Tie agla field todta hai, aur sirf tie.**
