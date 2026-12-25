## Samasya

**`n` files pass karne ke wo tareeke gino jinme har ring me kam se kam `k` nurses hon.**

```text
Input   Output
3 3     2
3 4 5   6
        24
```

k = 3 aur 5 tak nurses par sirf ek ring ban sakti hai, to jawab 2!, 3! aur 4! hain.

## Samasya samjho

- Files pass karne ka tareeka ek permutation hai, aur rings uske cycles hain.
- `k = 2` apni file rakhna mana karta hai, jo mashhoor derangement case hai.
- `n < k` ho to koi tareeka nahi.

> **Note:** Saare queries ka `k` ek hai, to ek table sabka jawab deta hai.

## Hal tak pahuncho

### Example 1: barabar size ke do ring

n = 6 aur k = 3 lo. Nurse 1 ki ring ka size 3, 4, 5 ya 6 hai, par 4 ya 5 par 2 ya 1 nurse bachti hai jo kahin nahi aa sakti. Size 6 se 5! = 120 tareeke. Size 3 me 2 aur members order me chuno, 5 guna 4 = 20, aur bachi 3 nurses 2 tareeke se ring banati hain: 40. Kul 160.

**Kyun ye example?** Yeh pehla n hai jahan do ring aati hain, isse dikhta hai ki a(n-s) kyun chahiye.

### Brute force

Saare n! tareeke try karo aur har ring naapo. n = 10 ke aas paas ruk jaata hai.

### Optimal

a(n) jawab hai, a(0) = 1. Nurse 1 wali ring fix karo aur uska size s maano, s kam se kam k. Baaki members (n-1)!/(n-s)! tareeke se order me chunte hain. Bachi n - s nurses wahi niyam maanti hain. To a(n) sab s ka sum hai. m = n - s rakho: a(n) = (n-1)! guna m = 0 se n-k tak a(m)/m! ka sum. Yeh sum har n par sirf ek term badhta hai. Inverse factorials se bhaag hota hai.

## Code likho

Input padho, `countRings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-hospital-night-duty-ring-run]]

Time complexity O(max n + q) hai aur extra space O(max n) hai.

Aam galti: kisi bhi k par derangement wala niyam lagana, jo sirf unhi chhoti rings ko rokta hai jinke liye bana tha.

**Ek element ki cycle fix karo, phir andar ke sum ko running sum banao.**
