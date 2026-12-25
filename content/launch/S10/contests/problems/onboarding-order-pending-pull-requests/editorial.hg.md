## Samasya

**Training ka aisa order do ki saare pull requests ke merge days ka jod sabse chhota ho.**

```text
Input   Output
3 3     11
2 1 3
0 0 0
1 1
2 7
1 4
```

Order 0, 1, 2 me training day 2, 3 aur 6 par khatam hoti hai, jo 2 + 3 + 6 = 11 deta hai.

## Samasya samjho

- `g_i` aur `r_t` developers ke sets hain jo bitmask me likhe hain.
- `need` 2 wala request apne doosre reviewer ka intezaar karta hai.
- Jawab 32 bits se bada ho sakta hai.

> **Note:** Kisi set ke baad waiting ginti unke order par nirbhar nahi.

## Hal tak pahuncho

### Example 1: ek request, do approvals

Din 4 aur 1 lo aur ek request jise dono chahiye. Order 0, 1 day 4 aur 5 par, order 1, 0 day 1 aur 5 par khatam hota hai. Request dono baar day 5 par merge hota hai: pehle ek step ke din, phir doosre ke.

**Kyun ye example?** Isse dikhta hai ki har training step ka kharch har waiting request bharta hai.

### Brute force

Saare orders try karo aur har request chalao. Ye O(n! · m) hai, n = 18 ke liye bahut zyada.

### Optimal

Set S ke baad developer i ki training ke dauran har waiting request d_i jodta hai, to step ka kharch d_i guna w(S) hai. Phir allowed i par best[S + i] = min(best[S] + d_i · w(S)). w(S) ke liye U ko S ke bahar wale developers maano. need 1 wale request tab rukte hain jab unka mask U ke andar ho. need 2 wale tab jab S me zyada se zyada ek reviewer ho: ye count(U) plus, S ke har i ke liye, count(U + i) - count(U) hai. Sum over subsets har set ka count deta hai.

## Code likho

Input padho, `minTotalDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:onboarding-order-pending-pull-run]]

Time complexity O(2^n · n + m) hai aur extra space O(2^n) hai.

Aam galti: count(U) ghataye bina count(U + i) jodna, jisse bina trained reviewer wala request kai baar gina jaata hai.

**Finishing days ke jod ko waiting ginti guna duration banao, phir har set ki waiting ginti ek saath nikaalo.**
