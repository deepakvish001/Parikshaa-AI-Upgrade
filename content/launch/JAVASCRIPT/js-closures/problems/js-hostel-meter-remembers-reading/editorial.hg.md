## Samasya

**Har room ka function pichhli accepted reading kaise yaad rakhe?**

```text
Input    Output
2 3      30
100 40   5
1 130    20
2 45
1 150
```

Room 1 `100` se shuru hota hai, isliye `130` par `30` aata hai, aur baad mein `150` par `20`. Room 2 `40` se shuru hota hai, isliye `45` par `5`.

## Samasya samjho

- Refuse hui reading purani reading ki jagah nahi leti.
- Purani ke barabar reading accept hoti hai aur `0` deti hai.
- Rooms apni memory kabhi share nahi karte.

> **Note:** memory sirf accept wale raaste par badalti hai.

## Hal tak pahuncho

### Example 1: typing ki galti

Ek room `200` se shuru hota hai. Warden `260` likhta hai, to `read` `60` deta hai aur `260` yaad rakhta hai. Phir galti se `26` likhta hai. Ye chhota hai, to `read` `-1` deta hai aur ab bhi `260` yaad rakhta hai. Jab wo `275` likhta hai, jawab `15` hai, `249` nahi.

**Kyun ye example?** isse dikhta hai ki galat reading store karne se agla bill bigad jaata.

### Brute force

Room number se indexed pichhli readings ka array har reading ek step mein kar deta hai. Par caller ko har baar room number dena padta hai aur program ki koi bhi line array badal sakti hai.

### Optimal

Local variable aam taur par function return hote hi chala jaata hai. Yahan return hua function use abhi bhi use karta hai, isliye JavaScript use zinda rakhta hai. `makeMeter(start)` `start` ko `last` mein rakhta hai aur `read` return karta hai. `read` ki har call nayi value ko `last` se compare karti hai. Chhoti value par turant `-1`. Warna difference nikalta hai, nayi value `last` mein save hoti hai aur difference return hota hai. `makeMeter` ki har call naya `last` banati hai, isliye rooms alag rehte hain.

## Code likho

Input padho, `makeMeter` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(n) hai.

Aam galti: `last` ko `makeMeter` ke bahar rakhna, jahan har naya room pichhle room ki reading mita deta hai.

**Closure ek function hai un variables ke saath jo use ab bhi yaad hain.**
