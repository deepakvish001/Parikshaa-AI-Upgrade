## Samasya

**Har lauti chaabi ka hook print karo aur aakhir me apne hook par na tangi chaabiyan gino.**

```text
Input   Output
4 6     1
1 1     2
1 3     3
2 3     3
1 2
2 1
2 2
```

Chaabi 1 aur 3 li jaati hain, to hook 1 aur 3 khaali hain. Chaabi 3 lautti hai aur hook 1 leti hai. Baad me chaabi 1 aur 2 hook 2 aur 3 par jaati hain, aur sirf chaabi 4 apni jagah rehti hai.

## Samasya samjho

- Chaabi lene se wahi hook khaali hota hai jis par wo hai, jo zaroori nahi ki uska apna ho.
- Wapsi hamesha sabse chhote khaali hook par hoti hai.
- Aakhir me bahar wali chaabiyan nahi gini jaati.

> **Note:** Kuch galat taangne ke baad chaabi `x` hook `x` par nahi rehti, isliye har chaabi ki jagah yaad rakhni hogi.

## Hal tak pahuncho

### Example 1: ek chaabi do baar li gayi

4 hooks lo. Chaabi 2 aur 4 jaati hain. Chaabi 4 pehle lautti hai aur hook 2 par jaati hai. Phir chaabi 4 dobara li jaati hai, ab hook 2 se. Chaabi 2 lautti hai aur wo bhi hook 2 par jaati hai.

**Kyun ye example?** Jo program chaabi `x` lene par hook `x` khaali karta hai, wo chaabi 4 ko doosri baar lene par galat ho jaata hai.

### Brute force

Board ko list me rakho aur har wapsi par hook 1 se khaali jagah dhundho. 10^5 entries aur door wale khaali hooks par ye billions of looks hai.

### Optimal

`where[x]` yaani chaabi `x` ka hook, aur khaali hooks ka min-heap rakho. Lene par `where[x]` heap me daalo aur `where[x]` ko 0 karo. Wapsi par sabse chhota hook nikalo, `where[x]` me rakho aur print karo. Aakhir me wo chaabiyan gino jinka `where[x]` na 0 hai na `x`. Har entry `O(log n)` leti hai.

## Code likho

Input padho, `keyBoard` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hostel-key-board-lowest-hook-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: apna hook khaali ho to chaabi wahi taang dena, jabki guard number padhta hi nahi.

**"Sabse chhoti khaali jagah" ke liye khaali jagahon ko min-heap me rakho.**
