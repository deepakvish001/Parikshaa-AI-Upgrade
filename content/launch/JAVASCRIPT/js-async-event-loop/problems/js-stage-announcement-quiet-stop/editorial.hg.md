## Samasya

**Stream ki values aage kaise do, par ek jawab bahut der kare to chhod do?**

```text
Input    Output
2 10     got 7@4,8@44 ; done 54 ; returns 1 ; timers 0
2 0      got 5@3 ; error 5 ; returns 0 ; timers 0
4 7 30
10 8 0
hang 0
1 0
3 5 0
err 2
```

Pehli stream mein reader `7` ko 30 der rakhta hai, aur agli pooch ki ghadi uske baad hi chalti hai. `8` theek limit par aata hai, isliye yield hota hai. Teesri pooch ka jawab kabhi nahi aata, to generator 10 baad khatam hota hai aur source band karta hai.

## Samasya samjho

- Limit ek pooch ki hai, poori stream ki nahi.
- Bahar jaane ke chaar raaste hain: done, error, khamoshi, aur reader ka chale jaana.

> **Note:** source tabhi band karte hain jab wo khud khatam na hua ho.

## Hal tak pahuncho

### Example 1: jaldi jaane wala reader

Limit 20. Pehli pooch ka jawab 6 baad `40` aata hai; 20 wala timer clear hota hai aur `40` yield hota hai. Reader loop break karta hai. Generator `yield` par ruka hai, isliye break uske `finally` blocks chalata hai. Source abhi khula hai, to `return()` ek baar call hota hai.

**Kyun ye example?** reader ka `break` generator tak sirf `finally` se pahunchta hai.

### Brute force

Bina promises ke delays haath se jod kar har ek ko limit se compare kar sakte ho. Ye sirf jawab ka andaza hai; asli program delay ko beetne se pehle nahi jaanta, isliye use ek timer chahiye jo jawab se race kare.

### Optimal

Loop ke har chakkar mein ek promise banao jo diye hue clock par `ms` baad resolve ho, aur use `source.next()` se race karao. `Promise.race` jo pehle aaye usse settle hota hai, aur source ka rejection usme se paar ho jaata hai. Timer `finally` mein clear karo, taaki success aur error dono safai karein. Yaad rakho ki source khud khatam hua ya nahi; bahar wala `finally` na hone par `return()` call kare. Loop tabhi aage badhta hai jab reader dobara maange, isliye rakhne ka time kabhi nahi ginta.

## Code likho

Input padho, `untilQuiet` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total values) hai aur extra space O(1) hai.

Aam galti: loop se pehle ek hi timer lagana. Chhoti streams pass ho jaati hain aur lambi par chalti hui streams kat jaati hain.

**Ek pooch, ek timer, aur har exit `finally` se.**
