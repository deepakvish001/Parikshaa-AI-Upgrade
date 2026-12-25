## Samasya

**26 sawaalon me code pakka karo, chahe ek jawab galat ho.**

```text
Input   Output
1       4
5 4 2
```

Vault me paanch code hain aur doosra jawab jhooth hai; jin codes ko do galat jawab chahiye wo khatam, aur sirf 4 bachta hai.

## Samasya samjho

- Code tabhi khatam hota hai jab do jawab uske khilaaf hon.
- Wahi sawaal dobara poochh sakte ho, par wo naya sawaal ginta hai.
- n ek million tak ho to 26 sawaal achhe split ke liye bas kaafi hain, har sawaal dohrane ke liye bahut kam.

> **Note:** Ek jhooth jawabon ko bharosemand nahi chhodta, phir bhi thresholds ki wajah se bache codes kuch hi intervals me rehte hain.

## Hal tak pahuncho

### Example 1: teen codes

Codes 1, 2, 3 lo aur poochho "zyada se zyada 1". Haan code 1 ko saaf chhodta hai aur 2, 3 par ek khilaaf jawab lagata hai. Na ulta karta hai. Saaf codes ka weight zyada hai, kyunki un par abhi ek jhooth ho sakta hai. Agle thresholds in weights ko baraabar karte hain jab tak ek code na bache.

**Kyun ye example?** Isse dikhta hai ki codes ki halat mayne rakhti hai, sirf ginti nahi.

### Brute force

Binary search ka har step teen baar poochho. 20 steps me 60 tak sawaal, 26 se bahut zyada.

### Optimal

Har bacha code do halat me rakho: saaf, ya ek khilaaf jawab wala. q sawaal bache hon to saaf code ki q + 1 alag jhooth wali kahaniyan ho sakti hain aur marked ki sirf 1, to weight q + 1 aur 1 do. Achha sawaal dono possible total weight ko jitna ho sake barabar karta hai, to total har baar aadha hota hai. Bache codes kuch intervals hain jinki halat pata hai, aur haan ka weight threshold ke saath badhta hai, to intervals par chal kar aadhe tak pahunchne wala threshold nikaalo.

## Code likho

Input padho, `findCode` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:informant-who-lies-once-run]]

Time complexity O(q^2) per vault with q = 26 hai aur extra space O(q) hai.

Aam galti: bache codes ko ginti se aadha karna, ya confirm kiye jawab par bharosa karna.

**Jab jawab jhooth ho sakte hain, to bachi kahaniyon ki ginti balance karo, codes ki nahi.**
