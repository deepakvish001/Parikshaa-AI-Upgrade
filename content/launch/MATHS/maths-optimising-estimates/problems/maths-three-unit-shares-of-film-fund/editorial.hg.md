## Samasya

**`p/q` ko teen alag unit shares me likhne ke tareeke gino aur sabse chhota `z` nikaalo.**

```text
Input   Output
3 4     3 6
```

3/4 ke teen tareeke hain 1/2 + 1/5 + 1/20, 1/2 + 1/6 + 1/12 aur 1/3 + 1/4 + 1/6. Sabse chhota `z` 6 hai.

## Samasya samjho

- Unit share ke upar 1 hota hai.
- `x < y < z` kram ka matlab `1/x` sabse bada share hai.
- Teen shares ka har set ek baar gina jaata hai.

> **Note:** Statement me `z` par koi limit nahi, to limits maths se nikaalni hongi.

## Hal tak pahuncho

### Example 1: hisson ko bound karna

1/2 lo. Sabse bada share 1/2 se chhota aur 1/6 se bada hai, to `x` 3, 4 ya 5 hai. `x = 4` par bacha 1/4 hai, aur `y` 4 aur 8 ke beech hai. `y = 5` se 1/20 milta hai, `y = 6` se 1/12, aur `y = 7` se 3/28, jo unit share nahi.

**Kyun ye example?** Do chhoti ranges ek endless search ki jagah le leti hain, aur sirf `z` solve hota hai.

### Brute force

Lakhon ki safe limit tak saari jodiyan try karo. Ye tabhi chalta hai jab `q` bahut chhota ho.

### Optimal

Teen alag shares me sabse bada, jod ke ek tihaai se bada hota hai, to `1/x > p/(3q)`, aur poore jod se chhota. Isliye `q/p < x < 3q/p`. Bacha hua `n/d = (p·x − q)/(q·x)` do shares me bantta hai, aur unme bada wala `d/n < y < 2d/n` deta hai. Ab `1/z = n/d − 1/y`, to `z = d·y/(n·y − d)`. Division exact ho tabhi gino. `y < 2d/n` hai, to `z`, `y` se bada hai. Saara kaam integers me, aur `d·y` ko 64 bits chahiye.

## Code likho

Input padho, `unitShares` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-three-unit-shares-of-fil-run]]

Time complexity O(q² log q / p²) hai aur extra space O(1) hai.

Aam galti: `y = x` ya `z = y` allow karna, ya floating number se check karna ki `z` poora hai.

**Anjaan ko kram do, to sabse bada hissa dono bounds de deta hai.**
