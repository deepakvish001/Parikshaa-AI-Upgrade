## Samasya

**Loop mein functions kaise banayein ki har ek apni seat aur ginti rakhe?**

```text
Input          Output
2 3            1 chowk 1
chowk bazaar   2 bazaar 1
1              1 chowk 2
2
1
```

Seat 1 pehli aur teesri baar dabti hai, isliye `1` aur phir `2` dikhata hai. Seat 2 ek baar dabti hai aur `1` dikhata hai.

## Samasya samjho

- Press saare buttons ban jaane ke baad hote hain.
- Ginti seat ki hai, stop ke naam ki nahi.
- Seats `1` se gini jaati hain, array ki jagah `0` se.

> **Note:** closure variable ko hi yaad rakhta hai, us value ko nahi jo function banate waqt thi.

## Hal tak pahuncho

### Example 1: teen seats aur ek shared index

Teen stops par `var i` se loop chalao. Teeno functions usi ek `i` ko dekhte hain. Loop khatam hone par `i` `3` hai. Pehla button dabao: wo `stops[3]` padhta hai, jo hai hi nahi, aur seat `4` batata hai. `let i` ke saath pehla function `0` wala `i` rakhta hai aur seat `1` batata hai.

**Kyun ye example?** teen seats wala case dikhata hai ki galat seat number loop variable ki aakhri value hai.

### Brute force

Counts ka array rakho aur har press mein di gayi seat se count dhoondho. Ye tez hai, par tab button ko uski seat batani padti hai, jo use khud yaad rakhni hai.

### Optimal

`let` se likha `for` loop har round ko `i` ki nayi copy deta hai. Body ke andar `let` se bana variable bhi har round mein naya hota hai. Isliye loop ke andar `let times = 0` banao aur aisa function push karo jo `times` badhaye aur `i`, `stops[i]` aur `times` se text banaye. Ab har function program ke ant tak apne do variables rakhta hai. Buttons banana ek pass hai, aur har press ek step.

## Code likho

Input padho, `makeButtons` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: loop variable ya counter ke liye `var` likhna, jisse ek hi variable har button ka kaam karta hai.

**Jo loop functions banata hai, usme har round ko apne variables do.**
