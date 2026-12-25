## Samasya

**Aisa ek promise kaise banayein jo har entry ka wait kare, order bachaye aur failure par turant ruke?**

```text
Input    Output
3 3      ok 2
p        4 7 9
v 7
p
3 ok 9
1 ok 4
1 no 5
```

Entry 2 number hai, isliye sirf do promises ka wait hai. Teesri position pehle 9 ke saath khatam hoti hai, phir pehli 4 ke saath, aur event 2 ke baad kuch baaki nahi.

## Samasya samjho

- Saada number aise chalna chahiye jaise pehle se fulfilled promise.
- Settle hone ka waqt bhi answer ka hissa hai, sirf values nahi.
- Promise ek hi baar settle hota hai, isliye baad ke events kuch nahi badalte.

> **Note:** khali list mein koi handler chalta hi nahi, isliye uske liye alag line chahiye.

## Hal tak pahuncho

### Example 1: der se aaya failure

Teen pending coaches lo. Coach 2 theek batata hai: uski value box 2 mein jaati hai aur do baaki hain. Phir coach 3 kharabi batata hai. Bahar wala promise turant position 2 (0 se ginke) ke saath reject hota hai, chahe coach 1 ne kuch na kaha ho. Baad mein coach 1 ki theek report sirf ek box bharti hai jise koi nahi padhega.

**Kyun ye example?** isse dikhta hai ki failure baakiyon ka wait nahi karta.

### Brute force

Entries ko order mein `await` karne se array sahi banta hai, par entry 900 ka failure tabhi dikhta hai jab usse pehle ki 899 khatam hon, jo shayad kabhi na ho.

### Optimal

`resolve` aur `reject` ke saath bahar wala promise banao. Entries par ek baar loop chalao. Har ek ko `Promise.resolve` se lapeto aur do handlers lagao. Success handler `values[at]` likhta hai aur counter ghatata hai; zero par resolve. Failure handler position aur reason ke saath reject karta hai. Bahar wala promise pehli call ke baad sab ignore karta hai.

## Code likho

Input padho, `allOrAt` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: aakhri position bharne par resolve kar dena, ya `values.length` `n` hone par; holes wale array ki length pehle hi utni hoti hai.

**Jo baaki hai use gino, aur index par rakho.**
