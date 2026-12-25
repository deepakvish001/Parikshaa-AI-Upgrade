## Samasya

**Middlewares ko aise kaise jodein ki har ek baaki se pehle aur baad mein kaam kare, safe tareeke se, kai runs ek saath?**

```text
Input   Output
3 2     1> 1< => 10
log 1   1> 1< => 16
add 5
mul 2
0 3
```

Pehla parcel 0 se shuru hota hai, `add` use 5 karta hai, ant 5 wapas deta hai aur `mul` 10 return karta hai. Doosra 3 se 8 hota hai aur 16 return karta hai. `log` jaate waqt ek note aur aate waqt ek note likhta hai.

## Samasya samjho

- Return hui value `next()` ke raaste wapas aati hai.
- Throw karne wala plain function `next()` call karne wale ko rejected promise jaisa dikhna chahiye.
- Guard har run aur har middleware ka alag hota hai.

> **Note:** `next().catch(...)` tabhi chalta hai jab kuch throw hone par bhi `next` promise return kare.

## Hal tak pahuncho

### Example 1: do counter wala office

Counters `log 3` phir `add 2`, parcel 1. `run` `dispatch(0)` call karta hai: `log` `3>` likhkar `next` call karta hai. `dispatch(1)` 2 jodta hai aur apna `next` call karta hai. `dispatch(2)` ant ke paar hai aur 3 par resolve hota hai. Wo 3 wapas `log` tak aata hai, jo `3<` likhkar use return karta hai.

**Kyun ye example?** ek safar chain mein neeche jaata hai aur ek wapas aata hai.

### Brute force

Har step par list slice karke baaki ko dobara compose karo. Sahi hai par 30 counters ke 200 parcels par list baar baar copy hoti hai.

### Optimal

`run` ke andar `async` function `dispatch(i)` banao. Ant ke paar wo `ctx.value` return karta hai. Warna local flag `called` wala naya `next` banata hai aur `middlewares[i](ctx, next)` return karta hai. `async` hone se wo value aur throw dono ko promise bana deta hai.

## Code likho

Input padho, `compose` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(p * m) hai aur extra space O(m) hai.

Aam galti: called middlewares ka ek counter ya set `run` ke bahar rakhna, jisse pehle parcel ki wajah se doosra refuse ho jaata hai.

**Ek run ki state usi run ke andar rehti hai.**
