## Samasya

**Baat `1..n` ko chhedon me aise rakho ki chhed guna wazan ka sum theek `t` ho, ya batao ki nahi ho sakta.**

```text
Input   Output
9 190   6 7 8 5 4 3 9 2 1
```

190, ulte order 165 aur sorted order 285 ke beech hai, to order maujood hai aur ek print hota hai.

## Samasya samjho

- Sorted order sabse bada pull deta hai, ulta order sabse chhota.
- 3 chhed me values 10, 11, 13 aur 14 hain: 12 gayab hai.
- 4 chhed se aage koi gap nahi.

> **Note:** `t` karib `3·10^14` tak jaata hai, isliye 64-bit number chahiye.

## Hal tak pahuncho

### Example 1: chhah chhed

6 chhed aur `t = 80` lo. Limits 56 aur 91 hain. Chhed 6 me sabse bhaari baat rakhne par paanch chhed aur baat 1 se 5 ko 44 banana hai, unki range 35 se 55 hai, to fit hai. Phir chhed 5 me baat 5 rakhne par chaar chhedon ke liye 19 bachta hai, jo unke sabse chhote 20 se kam hai. To chhed 5 me baat 1 jaata hai aur baat 2 se 5 bachte hain. Chaaron chhedon me ek-ek extra hatane par baat 1 se 4 ke liye 44 - 5 - 10 = 29 bachta hai.

**Kyun ye example?** Isme dono choices aati hain, aur dikhta hai ki bache baat ko dobara number kaise dete hain.

### Brute force

Baaton ka har order try karo. n! orders hote hain, 10 baat ke baad bahut zyada.

### Optimal

`s` chhedon me aakhri chhed dekho. Sabse bhaari baat wahan: wo `s·s` leta hai, baaki chhedon me `1..s-1`. Sabse halka wahan: baaki me `2..s`, yaani `1..s-1` aur har chhed me ek extra. `s ≥ 5` par dono totals ki ranges overlap karti hain, to milkar har value cover hota hai. Isliye agar bacha hua `s-1` ke sabse chhote value se kam nahi to sabse bhaari lo, warna sabse halka lo aur yaad rakho ki aage ke saare baat ek upar khisak gaye. Aakhri chaar chhed saare order try karke solve hote hain.

## Code likho

Input padho, `placeStones` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:beam-holes-exact-turning-force-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: maan lena ki range ka har value banta hai, teen chhed par bhi.

**Jab do choices ki ranges overlap karti hain, to ek-ek chhed karke neeche utar sakte ho.**
