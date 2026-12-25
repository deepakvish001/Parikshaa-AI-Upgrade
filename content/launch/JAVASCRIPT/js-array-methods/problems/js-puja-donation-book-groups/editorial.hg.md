## Samasya

**Kisi bhi label se amounts ko group kaise karein aur pehli baar aane ka order kaise rakhein?**

```text
Input     Output
4         2
east 50   east 75 50 20 5
east 20   west 10 10
west 10
east 5
```

`east` pehle dikhta hai aur use 50, 20 aur 5 milte hain, total 75. `west` doosra hai, 10 ke saath.

## Samasya samjho

- Label hamesha string hai, chahe number jaisa dikhe.
- Groups ka order aur group ke andar ka order, dono copy ke hisaab se hain.

> **Note:** kuch labels aise naam hain jo objects pehle se use karte hain.

## Hal tak pahuncho

### Example 1: teen records

`9`, `2`, `9` lo, amounts 4, 6, 1. First value khaali `Map` hai. Label `9` naya hai, to use array milti hai aur 4 jaata hai. Label `2` naya hai aur use 6 milta hai. Label `9` pehle se hai, to 1 push hota hai. Groups ka order `9`, phir `2` rehta hai.

**Kyun ye example?** plain object `2` ko pehle dikhata.

### Brute force

Pairs ki list rakho aur har record ke liye usmein dhundho. 50000 alag labels par ye hazaar million se zyada comparisons hain.

### Optimal

Copy ko `reduce` karke `Map` banao. Har record ke liye label naya ho to khaali array banao, amount push karo, aur wahi `Map` return karo. `Map` keys ko values ki tarah compare karta hai, uske paas koi inherited key nahi, aur wo keys add hone ka order yaad rakhta hai. Har record average constant time leta hai. Wahi `Map` return karne se har step par copy nahi hoti.

## Code likho

Input padho, `groupByLabel` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: collection ke liye `{}` lena. `__proto__` prototype badal deta hai, `constructor` pehle se hota hai, aur number jaisi keys aage aa jaati hain.

**Keys logon se aati hon to `Map` mein group karo.**
