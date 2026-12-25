## Samasya

**Ek generator groups ke andar groups kaise chale, har ball de, aur har group ke baad uska total de, bina aage padhe?**

```text
Input                      Output
10                         4 1
( match ( over 4 0 ) 6 )   0 2
                           over 4 2
                           6 3
                           match 10 3
                           total 10
```

Match pehle over mein jaata hai: 4, phir 0, phir line `over 4`. Uske baad hi 6 padha jaata hai, aur aakhir mein `match 10` aata hai.

## Samasya samjho

- Values ka order words ka order hai, aur group ki line wahan aati hai jahan uska `)` hai.
- Line ka doosra number batata hai ki match kahan tak padha gaya.

> **Note:** return ki gayi value yield nahi hoti; `for...of` use kabhi nahi dekhta.

## Hal tak pahuncho

### Example 1: andar ka group

`( m ( a 2 3 ) 1 )` lo. `m` ka generator `a` wale ko delegate karta hai, jo 2 aur 3 yield karta hai, phir `a 5`, aur 5 return karta hai. Wahi 5 `m` mein `yield*` ki value hai. Ball 1 apna 1 yield aur return karti hai. To `m` `m 6` yield karta hai aur 6 return karta hai.

**Kyun ye example?** isme dono raaste saath dikhte hain: yield ki values caller tak jaati hain, return ka total parent ke paas lautta hai.

### Brute force

Ek aam recursive function se tree chalo jo array mein push kare, phir array yield karo. Lines wahi hain, par pehli value se pehle saari balls padh li jaati hain, isliye counts galat aate hain, aur ek value maangne par bhi poora match lagta hai.

### Optimal

Ball apne runs yield karke return karti hai. Group `total` rakhta hai, aur har part ke liye `total += yield* innings(part)` karta hai. `yield*` andar ki saari values seedha caller ko deta hai, jitni baar chahiye rukta hai, aur uski value andar ka return hoti hai. Loop ke baad group apni line yield karta hai aur total return karta hai.

## Code likho

Input padho, `innings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(size * depth) hai aur extra space O(depth) hai.

Aam galti: `yield innings(part)` likhna, jo generator object hi de deta hai, ya ye bhoolna ki `yield*` ki value hoti hai aur total shared variable mein ginna.

**`yield*` values caller tak bhejta hai aur return value aapke paas laata hai.**
