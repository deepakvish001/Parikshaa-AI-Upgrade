## Samasya

**Har bay ka ek function banao jo bahut baad mein call hone par bhi apni bay jaanta ho.**

```text
Input     Output
3 3       Bay 2: route 7
12 7 40   Bay 1: route 12
2 1 3     Bay 3: route 40
```

Routes 12, 7 aur 40 hain. Bay 2 ka press route 7 deta hai, phir bay 1 se 12 aur bay 3 se 40. Press ke order se koi fark nahi padta.

## Samasya samjho

- Koi bhi function call hone se pehle saare functions ban jaate hain.
- Har function bina argument ke hai, isliye use apni bay khud yaad rakhni hai.

> **Note:** ek bay kai baar dab sakti hai aur har baar wahi jawab dena hai.

## Hal tak pahuncho

### Example 1: do bays

Routes 50 aur 60 lo. Loop ke pehle turn mein `i` 0 hai, aur wahan bana function isi `i` ko dekhta hai. Doosre turn mein value 1 wala naya `i` hota hai, aur doosra function use dekhta hai. Loop khatam. Ab pehla function call hota hai: wo apna `i` dekhta hai, jo ab bhi 0 hai, aur `Bay 1: route 50` kehta hai.

**Kyun ye example?** function chalte waqt loop khatam ho chuka hai, phir bhi use sahi number milta hai.

### Brute force

Pehle saari strings banao, array mein rakho aur function number `k` se entry `k` return karwao. Ye chalta hai, par phir bhi har function ko apna `k` pata hona chahiye, aur asli sawaal yahi hai.

### Optimal

Function un variables ko pakde rehta hai jo uske banne ki jagah par dikhte the. `for` loop ke header mein `let` ho to loop ke har turn ka apna block aur apna `i` hota hai. Isliye har turn ka function alag variable rakhta hai. Uske andar se `Bay i+1` aur `routes[i]` return karo. Banane mein har bay ka ek step aur har press ka ek step lagta hai.

## Code likho

Input padho, `makeCallers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: `var i` likhna: poore function mein ek hi `i` hota hai, loop ke baad wo `n` ke barabar hota hai, aur har button aisi bay ki baat karta hai jo hai hi nahi. Loop ke bahar declare ki hui string mein bhi yahi dikkat hai, wo aakhri bay dohrati hai.

**Jo function ko yaad rakhna hai, use us turn ke block ke andar declare karo.**
