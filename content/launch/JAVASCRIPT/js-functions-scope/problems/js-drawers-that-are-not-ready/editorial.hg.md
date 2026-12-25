## Samasya

**Jo variables shayad abhi declare nahi hue, unka haal kaise batayein aur kaise pakdein ki kaun abhi khula?**

```text
Input     Output
2 4       later empty
let 7     empty* =0
var 0
check 1
step 1
step 2
check 1
```

Pehle check par drawer 1 ek `let` hai jiski line chali nahi, isliye padhna error deta hai; drawer 2 `var` hai, jo `undefined` padhta hai. Ek ek step ke baad pehla declare hai, khaali aur star ke saath, aur doosre mein 0 hai.

## Samasya samjho

- Padhne ke chaar ant ho sakte hain: ReferenceError, koi aur error, `undefined`, ya value.
- `null`, `false`, `0`, `NaN` aur khaali string values hain.
- Star sirf ek watcher ke itihaas par depend karta hai.

> **Note:** bina value wale `let` mein uski line chalne ke baad `undefined` hota hai.

## Hal tak pahuncho

### Example 1: ek drawer, waqt ke saath

Value 12 wala `let` drawer, watcher 1 dekhta hai. Pehla check: read error deta hai, word `later` hai aur flag lag jaata hai. Ek step: line `let box;` chalti hai, to agla check `undefined` padhta hai, `empty*` print karta hai aur flag hatata hai. Ek aur step: assignment chalta hai, aur check bina star ke `=12` print karta hai.

**Kyun ye example?** star sirf `later` se bahar aane ko dikhata hai.

### Brute force

Pichhle check ka har word save karo aur saved word ko `later` se compare karo. Memory wahi lagti hai, bas ek flag ki jagah text.

### Optimal

`makeWatcher` flags ka array banata hai aur aisa function lautata hai jo use closure mein rakhta hai, isliye do watchers use kabhi share nahi karte. Har reader ko `try` mein call karo aur value ko `===` se `undefined` se compare karo; `catch` mein `instanceof ReferenceError` dekho. Phir purane flag se star lagao aur naya flag rakho.

## Code likho

Input padho, `makeWatcher` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d) per check hai aur extra space O(d) per watcher hai.

Aam galti: har error ko `later` maanna, khaali check ke liye `==` ya `!value` lagana, ya flags ko function ke bahar ek array mein rakhna.

**Apni line se pehle `let` `undefined` nahi hota: use padha hi nahi ja sakta.**
