## Samasya

**Original list ko chhede bina records ko chaar rules ke order mein kaise lagate hain?**

```text
Input          Output
3              meena gopal ravi
ravi 2 40 5    ravi meena gopal
meena 4 30 9
gopal 2 65 8
```

Sample 1 mein Meena severity se jeetti hai. Gopal aur Ravi usme barabar hain, aur age rule 65 saal ke Gopal ko 40 saal ke Ravi se aage rakhta hai, arrival dekhne se pehle hi. Doosri line batati hai ki list nahi badli.

## Samasya samjho

- Rules ki importance ka pakka order hai: baad ka rule tabhi kaam aata hai jab pehle wale barabar hon.
- Age rule mein sirf do groups hain.
- Output ki doosri line check karti hai ki input list bachi rahi.

> **Note:** `False` `True` se pehle sort hota hai, isliye `age < 60` seniors ko pehle rakhta hai.

## Hal tak pahuncho

### Example 1: mili juli directions

`(x, 2, 80, 30)` aur `(y, 2, 10, 4)` lo. Keys hain `(-2, False, 30, x)` aur `(-2, True, 4, y)`. Pehla hissa barabar hai, doosra faisla karta hai, aur `x` pehle jaata hai jabki `y` kaafi pehle aaya tha.

**Kyun ye example?** isse dikhta hai ki key ke hisson ka order hi importance ka order hai.

### Brute force

Ek answer list rakho aur har patient ko rule by rule compare karke sahi jagah daalo. Sahi hai par n guna n steps tak lagte hain, bees hazaar patients ke liye lagbhag 4 guna 10^8, bahut slow.

### Optimal

Har patient ke liye ek tuple banao: `-severity`, `age < 60`, `arrival`, `name`. Tuples hissa dar hissa compare hote hain, jo bilkul rules ki list hai. Ye function `sorted` ko `key` ke roop mein do; cost n log n hai aur input waisa hi rehta hai.

## Code likho

Input padho, `triage` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: severity ke liye `reverse=True` lagana; wo baaki teen rules bhi ulta kar deta hai.

**Ek tuple key, ek sign flip, aur nayi list ke liye `sorted`.**
