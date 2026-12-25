## Samasya

**Kai iterators par lazy tareeke se baari baari kaise lein aur jo khule reh jaayein sabko band karein?**

```text
Input          Output
1              eggs 7 10 1 15 2
3 5            calls 2 2 2
list 1 7       opened 3
endless 10 5   closed 2 3
list 3 1 2 3   ok
```

Baari se 7, 10 aur 1 milte hain. Phir belt 1 done kehti hai, belt 2 aur 3 se 15 aur 2 milte hain, aur reader break karta hai, jisse dono khuli belts band hoti hain.

## Samasya samjho

- Belt kholne se lekar done ya throw tak khuli hai.
- `next()` pehle se call karna `calls` line mein dikh jaata hai.
- `break` generator tak uske `yield` par `return` ban kar pahunchta hai.

> **Note:** jis belt ka aakhri anda abhi liya gaya usne done nahi kaha, isliye wo bhi band hoti hai.

## Hal tak pahuncho

### Example 1: doosri belt mein jam

Belts: endless `2, 4, …`, phir ek ande 3 ke baad jam. Baari se 2 aur 3, phir 4 milta hai. Belt 2 par agli call throw karti hai. Belt 2 list se hatti hai, error loop se bahar jaata hai, aur `finally` sirf belt 1 par `return` call karta hai.

**Kyun ye example?** dikhata hai ki kis belt ko band nahi karna.

### Brute force

Har belt ka done flag rakho aur har round mein sab par se guzro. 1000 belts mein 999 khatam hon to har ande ke liye lagbhag 1000 baar dekhna padta hai.

### Optimal

Sirf khule iterators ek array mein rakho aur ek turn index. `yield` se theek pehle ek baar `next` call karo. Done aaye to us iterator ko hatao, index mat badhao. `next` throw kare to hata kar dobara throw karo. Sab ke aas paas `try`, aur `finally` mein bache hue par `return`: isse normal ant, jaldi rukna aur error teeno sambhal jaate hain.

## Code likho

Input padho, `roundRobin` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L + k * k) hai aur extra space O(k) hai.

Aam galti: belts ko `finally` ke bajaye loop ke baad band karna; `break` wahan pahunchta hi nahi.

**Jo iterators haath se kholta hai use haath se band bhi karna hai.**
