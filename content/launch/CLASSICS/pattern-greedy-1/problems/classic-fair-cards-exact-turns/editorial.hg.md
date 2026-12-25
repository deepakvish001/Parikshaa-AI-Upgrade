## Samasya

**Card ko theek `k` baar paltne ke baad sabse bada total nikaalo.**

```text
Input       Output
4 2         16
-2 4 -7 3
```

Do turns hain aur do negative cards, `-7` aur `-2`. Dono palatne par `7` aur `2` milte hain, to total 7 + 2 + 4 + 3 = 16 hai.

## Samasya samjho

- Ek turn se ek card ka sign badalta hai.
- Saare `k` turns use karne hain, chahe aage paltna nuksaan hi kare.
- Ek hi card par ek se zyada turns lag sakte hain.

> **Note:** Ek hi card par do turns ek doosre ko kaat dete hain, isliye even spare turns se koi nuksaan nahi.

## Hal tak pahuncho

### Example 1: negative cards se zyada turns

Cards `-5 2 6` aur `k = 4` lo. `-5` ko `5` banao. Teen turns bache. Do turns kisi bhi card par kat jaate hain. Aakhri turn kisi card par lagana hi hai, aur card `2` par nuksaan sabse kam hai. Total 5 - 2 + 6 = 9 hai.

**Kyun ye example?** Yahan spare turns odd hain, isliye jawab absolute values ke sum se kam hai.

### Brute force

Cards ka har group chuno jo aakhir me palta rahe, aur sirf wo group rakho jiska size `k` me fit ho. 100000 cards par group bahut hi zyada hain.

### Optimal

Negative card `x` ko paltne se `-2x` judta hai, jo sabse negative card par sabse bada hai. Isliye sort karo aur jab tak turns bache hain, sabse chhote se negatives palto. Agar turns ab bhi bache hain aur odd hain, to ek card ka sign ek baar aur badlega. Uski keemat uski absolute value ka do guna hai, to palatne ke baad wale saare cards me sabse chhoti absolute value chuno. Total 64-bit me rakho.

## Code likho

Input padho, `bestTotal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-fair-cards-exact-turns-run]]

Time complexity O(n log n) hai aur extra space O(1) besides the sorting hai.

Aam galti: aakhir me sorted list ke pehle card se ghatana. Wo sabse negative card tha, to palatne ke baad aksar sabse bada hota hai.

**Spare turns ka asar sirf unke even ya odd hone se hota hai.**
