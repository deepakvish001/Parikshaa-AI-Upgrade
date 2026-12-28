## Samasya

**Ek random walk ko theek karo taaki wo waiting times par diye gaye weight ke anupaat mein jaaye.**

```text
Input              Output
1                  4 3.88597540 7.38905610 2.71828183
4 1 1 1 1
1 1 -1 0.5
0.5 0.05 0.4 0.9
```

Doosre proposal 7.389 ka chance (7.389 / 2.718)² · e^(-4.671) = 0.069 hai. Coin 0.05 usse kam hai, isliye walker wahan jaata hai.

## Samasya samjho

- List mein har step ki ek entry hai, refuse hue step ki bhi.
- Ratio 1 ya zyada ho to move chance 1 hai.
- `z` negative ho sakta hai; tab proposal abhi ke wait se chhota hota hai.

> **Note:** Har galti akele bhi average galat kar deti hai, isliye ek ko theek karna kaafi nahi hai.

## Hal tak pahuncho

### Example 1: upar ki taraf ek step

a = 0, b = 0.5, x = 1 aur y = 2 lo. Sirf weights se e^(-0.5) = 0.607 milta hai. Waapsi ka raasta y / x = 2 ka factor jodta hai, isliye ratio 1.213 hai aur walker pakka move karta hai. Coin 0.7 ko toota hua program refuse kar deta.

**Kyun ye example?** Ek hi coin par dono rules alag jawab dete hain.

### Brute force

Har step par dono jump densities poori nikaalo. Order mein ye utna hi tez hai aur chhote formule ko jaanchne ke kaam aata hai, par bahut sa kaam aisa karta hai jo kat jaata hai.

### Optimal

`y` ka log `x` ke log ke aas paas normal hai, isliye `y` par girne ki density ek bell value bata `y` hai. Jaane aur lautne ki bell values barabar hain, aur sirf y / x bachta hai. Isliye ratio ka log (a + 1) · s · z - b · (y - x) hai. Ise coin ke log se compare karo, move karo ya ruko, aur dono haal mein jagah likho.

## Code likho

Input padho, `walk` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Refuse hue steps chhod dena. Walker zyada tar wahin refuse karta hai jahan weight zyada hai, isliye theek achhi jagah hi gayab ho jaati hain.

**Waapsi ka raasta dekho, aur khade rehne ka samay bhi gino.**
