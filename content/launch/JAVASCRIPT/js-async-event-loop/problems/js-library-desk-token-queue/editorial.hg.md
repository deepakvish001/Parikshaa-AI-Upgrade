## Samasya

**Tasks ek ek karke kaise chalao aur phir bhi tay karo ki har start event loop mein kahan pade?**

```text
Input     Output
2 4       b
0 t       start T2
1 -       end T2
add 1     a
micro a   done T2
add 2     start T1
log b     end T1
          done T1
          timer T1
```

`add 1` ko desk idle milti hai aur wo start queue karta hai. Script `a` queue karti hai, `T2` add karti hai aur pehle `b` print karti hai. Phir start urgent `T2` chunta hai. `T1` timer ka wait karta hai, isliye uska apna timer step sabse aakhir mein print hota hai.

## Samasya samjho

- Pehle synchronous lines, phir saare microtasks, phir ek timer aur phir saare microtasks.
- Der se chunne par naya urgent task aage nikal sakta hai.

> **Note:** do tasks ke beech desk aaram mein hai, idle nahi.

## Hal tak pahuncho

### Example 1: aaram ke beech add

`A` khatam hota hai aur `B` wait mein hai, to agle start ka timer lagta hai. Ek pehle wala timer urgent `C` add karta hai. Desk abhi busy hai, to `add` sirf `C` rakhta hai. Start timer chalta hai, urgent line dekhta hai aur `C` leta hai, phir `B` se pehle dobara aaram.

**Kyun ye example?** chunaav task shuru hote waqt hota hai, timer lagate waqt nahi.

### Brute force

Microtask queue aur timer queue kaagaz par banao aur ek ek callback chalao. Ek script ka sahi log mil jaata hai, aur apna code jaanchne ka tareeka yahi hai.

### Optimal

Do arrays aur ek `busy` flag rakho. `add` naya promise deta hai, task ko uske `resolve` aur `reject` ke saath rakhta hai, aur `busy` false ho to use true karke `start` ko microtask mein queue karta hai. `start` `async` hai: agla task leta hai, `try` mein await karta hai, phir koi wait mein ho to apne liye zero timer lagata hai, warna `busy` hata deta hai. Aakhir mein `add` ka promise settle karta hai. Fail sirf usi ek promise ko reject karta hai.

## Code likho

Input padho, `makeDesk` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m + s) hai aur extra space O(m) hai.

Aam galti: aaram wale timer se pehle `busy` hata dena. Us gap mein aaya `add` doosra worker shuru kar deta hai, aur do tasks saath chalte hain.

**Queue matlab ek flag, do lines aur start ka ek saaf niyam.**
