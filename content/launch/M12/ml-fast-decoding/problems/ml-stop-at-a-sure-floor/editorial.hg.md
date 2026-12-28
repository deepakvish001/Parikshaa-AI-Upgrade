## Samasya

**Har token ke liye pehli kaafi sure layer dhoondo, phir batao ki average kitni layers lagi aur jaldi wala answer kitni baar aakhri jaisa hai.**

```text
Input         Output
1             1.500000 0.500000
3 2 1 2 0.8
0.3
-1
1.5
0.5
1
0.9
1 -1
```

Token 0 2 layers leta hai aur agree karta hai, token 1 1 layer leta hai aur nahi karta: average 1.5, hissa 0.5.

## Samasya samjho

- Chance line ke barabar ho tab bhi line tak pahunchna maana jaata hai.
- Aakhri layer token ko hamesha bahar jaane deti hai, sure ho ya nahi.
- Agree hona aakhri layer ke word se dekha jaata hai, asli label se nahi.

> **Note:** Neechi line bahut layers bachati hai par zyada answers badalti hai; teams dono numbers plot karke line chunti hain.

## Hal tak pahuncho

### Example 1: ek token, teen layers

Sabse bade chances 0.4, 0.75, 0.9 aur line 0.7. Token layer 2 ke baad nikalta hai, jabki layer 3 zyada sure hai. Line 0.95 ho to poori 3 layers lagti hain.

**Kyun ye example?** Isme dono rules saath dikhte hain: pehli sure layer ginti hai, aur aakhri layer safety net hai.

### Brute force

Tokens, layers, words aur dimensions par loop chalao. Sabse bade case mein kareeb 280 million multiplications hain, plain Python ke liye bahut zyada.

### Optimal

Ek matrix product saari layers aur tokens ke scores deta hai. Har token ka sabse bada score ghatao, taaki har exponent zyada se zyada 0 ho; tab sabse bada chance 1 bata sum hai. Line se compare karo, aakhri row ko true karo, aur layers par `argmax` se pehla true dhoondo.

## Code likho

Input padho, `leave_early` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L * n * d * V), all in array operations hai aur extra space O(L * n * V) hai.

Aam galti: Bina true wale column par `argmax` chalana. Wo 0 deta hai, aur sabse kam sure token sabse pehle nikalta dikhta hai.

**Pehla sure floor, warna sabse upar wala floor.**
