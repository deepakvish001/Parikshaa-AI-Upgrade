## Samasya

**Naam ki badli hui copy kaise banayein jabki asli naam jaisa type hua tha waisa rahe?**

```text
Input   Output
2       Rohit (c) | rohit
rohit   Meena (c) | meena
meena
```

`rohit` se nayi string `Rohit (c)` banti hai, aur variable `name` mein ab bhi `rohit` hai, jo bar ke baad print hota hai.

## Samasya samjho

- Returned string ek nayi value hai; program purani wali uske saath print karta hai.
- Sirf position 0 wale character ka case badalta hai.

> **Note:** plain script mein string ki kisi position par likhne se koi error nahi aata aur kuch hota bhi nahi.

## Hal tak pahuncho

### Example 1: naya captain

`sunil` lo. Pehla character `name[0]` hai `s`, aur `toUpperCase()` nayi string `S` deta hai. `name.slice(1)` deta hai `unil`. ` (c)` ke saath jodne par result `Sunil (c)` hai. Variable `name` ko sirf padha gaya, isliye wo ab bhi `sunil` hai.

**Kyun ye example?** har step ne nayi string banayi aur kisi ne purani ko chheda nahi.

### Brute force

Positions par loop chalao aur har character ko khaali result mein jodo, position 0 par use upper case karke. Ye chalta hai aur har character par ek step leta hai, par itne chhote kaam ke liye lamba hai.

### Optimal

String aisi value hai jise edit nahi kar sakte. Isliye use badalne wale aur rakhne wale hisson mein kaato, pehle hisse ko `toUpperCase()` se badlo, aur tukde `+` se jodo. Cost naam ki length jitni hai.

## Code likho

Input padho, `captainName` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(total length) hai.

Aam galti: `name[0] = name[0].toUpperCase()` likhkar `name` return karna; assignment ignore ho jaata hai aur naam waisa hi wapas aata hai.

**String methods edit nahi karte; wo nayi string dete hain, isliye unka return use karo.**
