## Samasya

**`bagFor` kaise likhein ki program use uski jagah se upar call kar sake?**

```text
Input    Output
3        NORTH 1
110001   WEST 1
400050   NORTH 2
110002
```

PIN texts 110001, 400050 aur 110002 1, 4 aur 1 se shuru hote hain, isliye NORTH, WEST aur NORTH jaate hain, aur ginti 1, 1 aur 2 hai.

## Samasya samjho

- Sahi PIN chhe digits ka hai aur pehla `0` nahi; baaki sab return hota hai.
- Call tab hoti hai jab program ne tumhare code wali lines abhi chalayi nahi hain.

> **Note:** program ki pehli line `main()` hai, isliye uske neeche kuch bhi execute nahi hua.

## Hal tak pahuncho

### Example 1: jaldi wali call

Socho engine chalane se pehle poori file padhta hai. Use `function bagFor` milta hai aur wo poora function turant bana deta hai. Phir pehli line `main()` chalati hai, jo PIN `30x001` padh kar `bagFor` call karta hai. Function maujood hai, apni bags ki list banata hai, letter dekhta hai aur `RETURN` deta hai.

**Kyun ye example?** function ne jo bhi use kiya wo uske andar tha ya pehle se bana tha.

### Brute force

Nau `if` lines wala declaration chal jaata hai. Wo lamba hai, aur kisi ek line ka galat digit aasani se chhoot jaata hai.

### Optimal

`function bagFor(pin)` likho. Aisa declaration apni body ke saath hoist hota hai. Bags ki list andar rakho, taaki call ke dauraan bane. Poore text ko `/^[1-9][0-9]{5}$/` se check karo, phir pehle digit ko list ka index banao.

## Code likho

Input padho, `bagFor` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per letter hai aur extra space O(1) hai.

Aam galti: `const bagFor = ...` likhna, jo yahan ReferenceError deta hai, ya `var bagFor = function`, jahan naam abhi `undefined` hai; aur list ko function ke bahar rakhna, jiski abhi koi value nahi.

**Hoisting se function jaldi milte hain, values nahi.**
