## Samasya

**Wo pehle cuts gino jinke baad doosra guard haarne wali position me ho.**

```text
Input   Output
4       1
1 2
2 3
1 4
```

Box 2 wali chain ka number 2 hai aur akele taar ka 1, to box 1 ka number 3 hai. Taar 2-3 kaatne par chain 1 ki reh jaati hai, aur 1 XOR 1 = 0.

## Samasya samjho

- Cut se taar ke neeche latakta poora tukda hat jaata hai.
- Pehla cut tab jitaata hai jab bachi position doosre guard ke liye haarne wali ho.
- Taar kisi bhi order aur direction me diye hote hain.

> **Note:** Panel par alag latakte tukde independent games hain, isliye unke numbers XOR se judte hain.

## Hal tak pahuncho

### Example 1: ek fork aur ek akela taar

Box 2, box 1 se latka hai aur uske do leaves hain. Uska number 1 XOR 1 = 0 hai, to wo box 1 me 1 jodta hai. Box 1 par doosra akela taar bhi 1 jodta hai, aur box 1 ka number 0 banta hai: yahan Balwant ke paas koi jitaane wala cut nahi.

**Kyun ye example?** Isse dikhta hai ki badi branch bhi theek ek taar ke barabar ho sakti hai.

### Brute force

Khel ki har position ko taaron ka set maan kar search karo. Aisi positions 2 ki power 50000 tak hain.

### Optimal

Ek taar se shuru hone wali branch ki value neeche ke number se 1 zyada hai, aur ek box ki branches XOR se judti hain. Cut tab jeetta hai jab box 1 ka number 0 bane. Box 1 par need 0 rakho. Child ke liye `rest` parent ka number hai bina is child ke. Agar `rest` need ke barabar hai to ye taar kaatna jitaata hai. Warna child ko (need XOR rest) minus 1 banna hoga, agar wo negative na ho. Upar se neeche ek pass me saare taaron ka jawab mil jaata hai.

## Code likho

Input padho, `winningCuts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-guards-cut-alarm-wires-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: har cut ke liye box 1 tak ka raasta dobara ginna. Lambi chain par ye quadratic ho jaata hai.

**Har node se poochho ki use kaun si value chahiye, ye nahi ki har cut kya karta hai.**
