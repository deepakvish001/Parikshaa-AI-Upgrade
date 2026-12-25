## Samasya

**1 ya usse bade wo totals gino jo coupons ke theek ek set ka jod hain.**

```text
Input   Output
3       5
2 3 5
```

2, 3 aur 5 se totals 2, 3, do baar 5, 7, 8 aur 10 bante hain. Inme se paanch theek ek baar aate hain.

## Samasya samjho

- Set ka matlab jagah ke hisaab se coupons chunna hai, to same keemat se bhi alag sets bante hain.
- Saaf bill ka theek ek set hota hai, na zero na do.
- Khaali set 0 rupaye deta hai, jo nahi gina jaata.

> **Note:** Sabse bada total 100000 se zyada nahi, to saare totals ki table chhoti hai.

## Hal tak pahuncho

### Example 1: chaar coupons

1, 1, 3, 6 lo. Pehle 1 ke baad total 0 aur 1 ka ek tareeka hai. Doosre 1 se total 1 ke do tareeke aur total 2 ka ek. Coupon 3 se 3 aur 5 ek tareeke se bante hain, aur 4 do tareekon se. Coupon 6 se 6, 8, 9 aur 11 ek tareeke se judte hain, aur 7 aur 10 do se. Saaf totals 2, 3, 5, 6, 8, 9 aur 11 hain.

**Kyun ye example?** Barabar coupons kuch totals ko jaldi hi asaaf bana dete hain, aur un par bane aage ke totals bhi asaaf rehte hain.

### Brute force

Saare 2^n sets banao aur dekho har total kitni baar aaya. 100 coupons par ye kisi bhi computer ke bas ka nahi.

### Optimal

Poori ginti bahut badi ho sakti hai, par hame sirf ye puchna hai ki ginti 1 hai ya nahi. To `ways[s]` ko 0, 1 ya 2 rakho, jahan 2 matlab do ya zyada. Har coupon `c` ke liye `s` ko upar se neeche chalao aur `ways[s]` ko 2 aur `ways[s] + ways[s-c]` me se chhota rakho. Ant me 1 wale totals gino.

## Code likho

Input padho, `clearBills` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:canteen-bills-that-name-their-run]]

Time complexity O(n · S), S is the sum of all values hai aur extra space O(S) hai.

Aam galti: sirf reachable ya nahi rakhna, ya neeche se upar chal kar ek coupon do baar lagana. Poori ginti overflow bhi karti hai.

**Agar sirf ye jaanna hai ki ginti ek hai, to do par ginna band karo.**
