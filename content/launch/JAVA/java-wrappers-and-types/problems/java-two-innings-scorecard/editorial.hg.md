## Samasya

**Do `Integer` scores ko kaise compare karein jo gayab bhi ho sakte hain?**

```text
Input     Output
4         UP 75
30 45     SAME 400
200 200   ONE 12
- 12      NONE 0
- -
```

Player 1 30 se 45 par gaya. Player 2 ne do baar 200 banaye, isliye word SAME hai. Player 3 ka ek score hai aur player 4 ka koi nahi, aur gayab score total mein kuch nahi jodta.

## Samasya samjho

- `null` matlab batting nahi ki, jo 0 banane se alag hai.
- Barabar matlab numbers barabar, object ek hona nahi.
- Total mein `null` 0 maana jaata hai.

> **Note:** chhote numbers galat program ko bhi sahi dikha sakte hain.

## Hal tak pahuncho

### Example 1: ek hi score do baar

`a = 500` aur `b = 500` lo, jo `Integer.valueOf` se bane hain. Dono null nahi, to `a.equals(b)` poochhte hain, jo true hai: SAME, total 1000. `==` se program poochhta ki dono naam ek hi object ko dikhate hain ya nahi, jiska 127 ke upar Java koi vaada nahi karta.

**Kyun ye example?** isme wo number hai jo us range se bahar hai jise Java hamesha share karta hai.

### Brute force

Har value ko text banao, barabari ke liye text compare karo aur order ke liye phir parse karo. Traps se bachte ho par extra kaam hota hai aur null check phir bhi chahiye.

### Optimal

Pehle `null` sambhalo: dono, phir ek. Uske baad dono values hain, to `a.equals(b)` numbers compare karta hai, aur `b > a` safely unbox hota hai. `total` mein conditional jodne se pehle har `null` ko 0 kar deta hai.

## Code likho

Input padho, `compare` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: `a == b` likhna kyunki chhote numbers par pass ho gaya, ya `null` ko wahan pahunchne dena jahan `int` chahiye.

**null check karo, wrappers ko equals se compare karo.**
