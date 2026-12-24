## Samasya

**Ek coupon se sabse zyada paisa nikaalo jab har coupon cash hota hai ya teen chhote coupons me trade.**

```text
Input        Output
12 2 3 4 0   13
```

12 wala coupon 6, 4 aur 3 me trade hota hai, jinka jod 13, 12 se zyada hai.

## Samasya samjho

- floor ka matlab bhaag me remainder chhod dena.
- Har trade par ek baar fee lagti hai.
- Har coupon ka faisla alag hota hai.

> **Note:** State: coupon ka number. Transition: cash, ya teen chhote numbers me trade. Base case: 0 ki keemat 0.

## Hal tak pahuncho

### Example 1: aadha, teesra aur chhatha hissa

a = 2, b = 3, c = 6, f = 1 aur x = 18 lo. Trade se 9, 6 aur 3 milte hain. 6 trade karne par 3, 2, 1 milte hain, keemat 5, to 6 rakho. 9 trade karne par 4, 3, 1 milte hain, keemat 7, to 9 rakho. 18 ka trade 9 + 6 + 3 − 1 = 17 deta hai, to 18 cash karo.

**Kyun ye example?** Yahan trade theek lagta hai par fee cash ko behtar banati hai, aur number 3 kai baar aata hai.

### Brute force

Har baar teen coupons par recursion karo. Aadhe wale divisors aur n arab ke paas ho to tree me lagbhag 3 ki power 30 calls hain.

### Optimal

Kisi number ka jawab kabhi nahi badalta, to use store karo. Baar baar divide karne par floor(n / (a^i b^j c^k)) milta hai. Teeno powers 30 se zyada nahi, to alag numbers sirf kuch hazaar hain. Isse bada tree ek chhota memo ban jaata hai. n size ki table me arab cells lagte, isliye yahan memo sahi tareeka hai.

## Code likho

Input padho, `bestCoupon` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fair-coupon-three-smaller-run]]

Time complexity O(L^3), L is about 30 hai aur extra space O(L^3) hai.

Aam galti: n size ka array banana, ya teeno bachchon ko aage trade kiye bina cash kar dena.

**Jab states bikhre hon to poori table ki jagah unhe yaad rakho.**
