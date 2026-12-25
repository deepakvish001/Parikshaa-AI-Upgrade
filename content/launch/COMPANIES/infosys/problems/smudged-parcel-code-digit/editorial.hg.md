## Samasya

**Sabse chhota digit batao jo code ko valid banaye, aur aise kitne digits hain.**

```text
Input   Output
5?72    2 3
```

`5?72` me `?` right se teesra hai, to wo triple hota hai. Pata digits ka total 14 hai. `?` ko 6 gina jaana chahiye, aur 2, 5 aur 8 aisa karte hain, kyunki inke 3 guna 6, 15 aur 24 hain.

## Samasya samjho

- Positions right end se gini jaati hain, left se nahi.
- Sirf ek digit gayab hai, to try karne ke liye bas das cheezein hain.
- Triple wali position teen digits le sakti hai, ya ek bhi nahi.

> **Note:** Bada product digit-digit karke juda jaata hai: `24` ko 6 gina jaata hai, 15 nahi.

## Hal tak pahuncho

### Example 1: mark triple wali position par

`?99` lo. Do nines position 1 aur 2 par hain, to wo 18 gine jaate hain. Mark position 3 par hai, to wo sirf 0, 3, 6 ya 9 gina ja sakta hai. Total 18, 21, 24 ya 27 banega. Inme se koi 0 par khatam nahi hota, isliye jawab `-1 0` hai.

**Kyun ye example?** Isse dikhta hai ki kuch codes theek ho hi nahi sakte.

### Brute force

Har digit ko string me rakho aur poora code dobara calculate karo. Ye 100000 characters par das passes hain, chal jaata hai par wahi jod baar baar hota hai.

### Optimal

Pata digits hamesha wahi ginte hain, to unhe ek baar jodo. Mark ki position yaad rakho. Phir har digit ko us position ke niyam se test karo, aur pehla kaam karne wala digit aur ginti rakho.

## Code likho

Input padho, `fitDigit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:smudged-parcel-code-digit-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: mark ki position triple wali ho tab bhi digit ko seedha jodna, ya pehle fit digit par ruk jaana.

**Jab sirf ek chhoti cheez unknown ho, baaki fix karo aur har value try karo.**
