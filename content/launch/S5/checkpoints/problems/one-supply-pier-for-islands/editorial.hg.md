## Samasya

**Wo island position chuno jisse sab logon ki total sailing sabse kam ho.**

```text
Input      Output
4          8 44
8 1 5 12
2 3 1 5
```

Sorted positions 1, 5, 8, 12 hain aur log 3, 1, 2, 5. 11 ka aadha position 8 par paar hota hai, to pier wahan banta hai aur dooriyon ka jod 44 hai.

## Samasya samjho

- Har island utni baar gina jaata hai jitne us par log hain.
- Pier kisi island par hi hona chahiye.
- Total barabar ho to chhoti position print hoti hai.

> **Note:** Total karib 10^15 tak ja sakta hai, to C++, Java aur C me 64-bit type lo.

## Hal tak pahuncho

### Example 1: ek taraf bhaari island

Positions 2, 4, 10 aur log 1, 1, 5 lo. Kul 7 log hain. Position 2 ke baad ginti 1, 4 ke baad 2, aur 10 ke baad 7. Aadha sirf 10 par poora hota hai, to pier wahan jaata hai, total 8 + 6 = 14.

**Kyun ye example?** Ginti se beech wala island 4 par hai, lekin bhaari island pier ko 10 tak kheench leta hai.

### Brute force

Har island ko pier maan kar baaki sab ki sailing jodo. Ye n guna n steps hain, sabse bade input ke liye karib 10 billion.

### Optimal

Pier ko ek unit right le jaane se left wale logon ki doori judti hai aur right wale logon ki ghatti hai. To jab tak aadhe se kam log peeche hain, total girta hai. Position se sort karo aur pehle us island par ruko jahan gine gaye log aadhe ho jaayein.

## Code likho

Input padho, `bestPier` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-supply-pier-for-islands-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: average position lena. Average squared distance ko chhota karta hai, seedhi doori ko nahi.

**Line par seedhi dooriyon ke liye beech wale aadmi ke paas jao, beech wale island ke paas nahi.**
