## Samasya

**End mark se pehle naam mein kitne characters hain?**

```text
Input   Output
2       2
Om      5
Aarav
```

`Om` `O`, `m`, `'\0'` ki tarah rakha hai, isliye walk index 2 par rukti hai. `Aarav` index 5 par rukta hai.

## Samasya samjho

- Array ka size har naam ke liye 41 hai; wo andar ke word ki length ke baare mein kuch nahi batata.
- End mark `'\0'` naam ka character nahi hai aur gina nahi jaata.

> **Note:** digit `'0'` ek aam character hai jiski value 48 hai; end mark `'\0'` ki value 0 hai.

## Hal tak pahuncho

### Example 1: lambe naam ke baad chhota naam

Maano array mein pehle `Kiran` tha aur phir usme `Bo` padha gaya. Ab bytes hain `B`, `o`, `'\0'`, `a`, `n`, `'\0'`. Walk `B` dekhti hai (count 1), `o` (count 2), phir `'\0'` milta hai aur ruk jaati hai. Answer 2 hai, jabki `a` aur `n` abhi bhi wahan pade hain.

**Kyun ye example?** isse dikhta hai ki sirf pehla end mark tay karta hai ki word kahan rukta hai.

### Brute force

Characters ko ek ek karke doosre array mein end mark tak copy karo, phir batao kitne copy hue. Ye sahi hai, par doosre array ki zaroorat nahi, kyunki sirf ginti poochhi gayi hai.

### Optimal

Counter 0 se shuru karo. Jab tak `s[n]` `'\0'` nahi hai, `n` ek badhao. Har step theek ek character dekhta hai, aur loop khatam hota hai kyunki har C string mein end mark hota hai. Tab counter usse pehle ke characters ki ginti ke barabar hota hai. Library ka `strlen` yahi walk karta hai; ek baar khud likhne se pata chalta hai ki uski keemat kya hai: har character ke liye ek step.

## Code likho

Input padho, `name_length` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(length) hai aur extra space O(1) hai.

Aam galti: poore array par loop chala kar jo bytes zero nahi hain unhe ginna; tab end mark ke baad ke purane letters bhi gine jaate hain.

**C string apne pehle `'\0'` par khatam hoti hai, array ke ant par nahi.**
