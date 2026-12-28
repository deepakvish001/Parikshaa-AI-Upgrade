## Samasya

**Har `k` ko score do ki uska smoothed letter model alag rakhe naamon ki kitni achhi ummeed karta hai, aur sabse achha return karo.**

```text
Input     Output
1         0.500000
1 1 3     14.247807 9.994443 18.499249
aa
a
1 0.5 2
```

Sirf do pairs chahiye. `k = 0.5` par model apne counts par sabse zyada bharosa karta hai, isliye score 9.99 teeno mein sabse kam hai.

## Samasya samjho

- Scores ki list `ks` ka kram rakhti hai.
- 27 agli mumkin cheezon ki ginti hai. Start mark kabhi aage nahi aata.
- Train naam na hon to har positive `k` sab jagah $1/27$ deta hai: score 27 hai.

> **Note:** Khud train naamon par `k = 0` hamesha sabse achha dikhta hai. Isiliye naam alag rakhne padte hain.

## Hal tak pahuncho

### Example 1: ek row haath se

Kisi letter ke baad counts `u` ke 3 aur `a` ka 1 hain, to $T = 4$. $k = 0.2$ par neeche $4 + 5.4 = 9.4$ hai. Phir `u` ko 3.2/9.4 milta hai, lagbhag 0.34, aur andekhe letter ko 0.2/9.4, lagbhag 0.02. Do dekhi aur 25 andekhi cheezein milakar 1 banti hain.

**Kyun ye example?** Isse dikhta hai ki 27 hi row ka sum 1 banata hai.

### Brute force

Har `k` ke liye saare dev naamon par dobara chalo. 50 values aur 300,000 letters par ye loop mein 15 million logs hain.

### Optimal

Wahi pairs baar baar aate hain. `train` ke pairs ek 27 by 27 table mein gino aur `dev` ke doosri mein. Har `k` ke liye probability ka log sirf un cells mein lo jo `dev` leta hai, use kitni baar leta hai usse guna karo, aur jodo. Unmein se koi 0 ho to score infinity hai.

## Code likho

Input padho, `best_k` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(letters + 27^2 * q) hai aur extra space O(letters + 27^2) hai.

Aam galti: `k = 0` par poori table ka sum lena. Jis cell ko koi nahi leta wo 0 guna infinity deta hai, jo `nan` hai.

**Counts ek list se seekho aur `k` doosri list par chuno.**
