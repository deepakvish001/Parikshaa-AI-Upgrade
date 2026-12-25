## Samasya

**Teen mein se ek tareeke se sabit hone wali slip kaise rakhein aur do slips ko sahi compare kaise karein?**

```text
Input   Output
4       ticket 7 0
P 7     token 7 0
T 7     berth S-7 0
B S 7   ticket 7 1
P 7
```

Number 7 ticket, token aur seat teeno mein aata hai. Kind alag hai, isliye har ek ki ginti zero hai. Doosra `P 7` sirf pehle wale se match karta hai.

## Samasya samjho

- Har slip teen forms mein se theek ek use karti hai.
- Alag kind ke barabar numbers same claim nahi hote.

> **Note:** berth ko do values chahiye, isliye uska union member ek chhota struct hai.

## Hal tak pahuncho

### Example 1: ek number, do matlab

`T 4`, phir `P 4`, phir `T 4` padho. Pehli slip ka tag token aur value 4 hai. Doosri ka tag ticket hai, isliye number 4 hone par bhi match nahi. Teesri ka tag token aur value 4 hai aur wo pehli se match karti hai: ginti 1 print hoti hai.

**Kyun ye example?** isse dikhta hai ki value se pehle tag faisla karta hai.

### Brute force

Har slip ko text buffer mein print karo aur `strcmp` se compare karo. Chalta hai, par saare texts ke liye jagah aur har jode ke liye extra kaam chahiye, aur data asal mein kya hai wo chhup jaata hai.

### Optimal

Union teeno members ko ek hi memory deta hai, isliye sirf aakhri likhe member ka matlab hota hai. Struct union ke saath enum tag rakhta hai. Har maker tag aur uska member set karta hai. `printClaim` aur `sameClaim` tag padhte hain aur phir sirf wahi member chhoote hain. Tags alag hon to koi member padhne se pehle hi jawab 0 hai.

## Code likho

Input padho, `sameClaim` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q^2) hai aur extra space O(q) hai.

Aam galti: tags dekhe bina members compare karna, ya das digit ka ticket number `int` mein rakhna.

**Bina tag ka union andaza hai; tag aur member saath set karo aur hamesha pehle tag padho.**
