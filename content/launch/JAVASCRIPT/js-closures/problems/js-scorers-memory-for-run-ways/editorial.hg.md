## Samasya

**Kaunsa wrapper do argument wale function ka har answer yaad rakhta hai, taaki koi pair do baar na bane?**

```text
Input   Output
2 1 2   2 6
1 4     2 0
3       1 6
1 2 3
1 2 3
1 3 3
```

Pehla sawaal chhe pairs dekhta hai. Doosra wahi pair poochta hai, isliye `fn` nahi chalta. Teesra bade pairs dekhta hai par kuch chhote saved milte hain aur `fn` sirf chhe baar chalta hai.

## Samasya samjho

- Doosra number asli kaam ginta hai, isliye bhoolne wali ya dobara ginne wali yaaddasht turant pakdi jaati hai.
- Do batters hain, to do memos hain, aur unke beech kuch bhi share nahi hona chahiye.

> **Note:** `fn` ke andar ki recursive calls `self` se jaati hain, isliye `self` memoized function hi hona chahiye.

## Hal tak pahuncho

### Example 1: do raaston par wahi case

Shots 1 aur 2 lo aur 3 balls mein 4 runs poochho. Ek raasta pehle 1 phir 2 khelta hai, doosra pehle 2 phir 1. Dono "1 ball bachi, 1 run bacha" wale pair par pahunchte hain. Pehla raasta use banakar key `1,1` ke neeche 1 rakhta hai; doosre ko key mil jaati hai aur wo turant laut jaata hai.

**Kyun ye example?** shots ke do alag order ek hi chhote case par milte hain, aur kaam sirf ek karta hai.

### Brute force

`fn` seedha khud ko call kare. 7 shots aur 60 balls par ye lagbhag 7 ki power 60 calls hain, jabki alag pairs sirf kuch hazaar hain.

### Optimal

`memoize` ek `Map` banata hai aur ek arrow function lautata hai jo us par closure rakhta hai. Wo function `12,3` jaisi key banata hai, `fn(memo, ...)` tabhi chalata hai jab map mein key na ho, aur saved value lautata hai. `memoize` ki har call naya map banati hai, isliye dono batters alag rehte hain. `self` ki jagah `memo` dene se recursive calls bhi yaaddasht se guzarti hain.

## Code likho

Input padho, `memoize` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(balls * runs * k) in total for a batter hai aur extra space O(balls * runs) hai.

Aam galti: `if (!cache.get(key))` likhna; 0 wala answer "saved nahi" lagta hai aur dobara banta hai.

**Closure ek private jagah hai jo tab tak zinda rehti hai jab tak use karne wala function zinda hai.**
