## Samasya

**Order beech mein fail ho to shelf ko pehle jaisa kaise rakhein?**

```text
Input             Output
2 2               held pen
pen 2             held pen
cap 0             no cap
0 3 pen pen cap   released pen
0 1 pen           released pen
                  result: failed: out of cap
                  held pen
                  paid 1
                  result: ok
                  stock: 1 0
```

Do pen hold hote hain, cap nahi hai, isliye `catch` dono pen release karta hai. Doosre order ko wo phir milte hain aur wo ek ke paise deta hai.

## Samasya samjho

- Reject hue `hold` ne kuch bhi hold nahi kiya.
- Payment saare hold ke baad hi aata hai.
- Stock line batati hai ki har fail order ne apne pieces lautaye ya nahi.

> **Note:** ek hi naam kai baar hold ho sakta hai, aur har piece ek baar release hota hai.

## Hal tak pahuncho

### Example 1: fail hone wala card

Pehle `rice` hold karo, phir `dal`: list hai rice, dal. `pay` reject hota hai, to control `catch` mein jaata hai. `dal` pop karke uska release await karo, phir `rice` ka. Ab jaakar `failed: card declined` return karo.

**Kyun ye example?** isse dikhta hai ki payment ki failure aur hold ki failure ka raasta ek hi hai.

### Brute force

Har hold ke around ek `try` aur `pay` ke around ek aur likho, aur release loop har `catch` mein copy karo. Chalta hai, par har copy ek nayi jagah hai jahan line bhool sakte ho.

### Optimal

Ek `try` loop aur payment dono ko cover karta hai. Naam ko `held` mein tabhi daalo jab uska `await` lauta aaye, taaki fail hua hold list mein kabhi na ho. `catch` mein list pop karo aur har release ko await karo, isse sabse naya pehle jaata hai. Message wahin se return karo; tab function kabhi reject nahi hota.

## Code likho

Input padho, `placeOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) hai aur extra space O(k) hai.

Aam galti: `await` ke bina `return shop.pay(...)` likhna; promise fail hone se pehle function `try` se nikal jaata hai, isliye `catch` chalta hi nahi.

**`try` ke andar jis promise ko await nahi kiya, wo guarded nahi hai.**
