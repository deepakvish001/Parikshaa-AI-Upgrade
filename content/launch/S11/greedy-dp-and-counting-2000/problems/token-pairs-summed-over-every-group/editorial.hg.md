## Samasya

**Tokens ke saare groups par paas wale jodon ki sabse badi ginti jodo.**

```text
Input     Output
4 2       6
4 9 1 3
```

Jodi wale har group me token 3 aur 1 ya 4 me se kam se kam ek hai, aur kisi group me do jode nahi ho sakte.

## Samasya samjho

- Numbers barabar hon tab bhi tokens alag log hain.
- Jodi ke liye farak zyada se zyada `gap` chahiye.
- Groups `2^n` hain, isliye jod modulo `1000000007` print hota hai.

> **Note:** Ek sorted group me left se padosiyon ko jodne par sabse zyada jode bante hain.

## Hal tak pahuncho

### Example 1: expire hone wala waiting token

Numbers 1, 5, 6 aur `gap = 1` lo. Token 1 ke baad aadhe groups me wo waiting hai. Token 5 se pehle wo door ho gaya, to wo groups "koi waiting nahi" wale groups me mil jaate hain. Phir token 5 kuch groups me wait karta hai, aur token 6 us se jud sakta hai. 5 aur 6 dono wale groups 2 hain, to jod 2 hai.

**Kyun ye example?** Isse dikhta hai ki purana waiting token kuch nahi badalta aur bhulaya ja sakta hai.

### Brute force

Saare groups banao aur har ek ke jode banao. 100000 tokens par groups bahut zyada hain.

### Optimal

Sorted group me ek waiting token rakho. Naya token paas ho to jodi, warna wo waiting ban jaata hai. Saare groups ke liye do states ke groups ki ginti aur jodon ka total rakho: koi waiting nahi, aur koi paas wala waiting. Token chhodne se kuch nahi badalta. Lene par free groups waiting me jaate hain, aur waiting groups ek-ek jodi ke saath free me. Yaad rakho har token ne waiting state me kya joda, aur jab wo `gap` se zyada peeche ho to use wapas free me daalo.

## Code likho

Input padho, `totalPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:token-pairs-summed-over-every-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: har paas wale padosi jode ko ginna. Teen paas tokens ek jodi banate hain, do nahi.

**Kai states ek jaisi chalti hon to unka jod rakho aur expire hone par hatao.**
