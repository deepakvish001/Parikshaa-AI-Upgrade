## Samasya

**Photo ko agle chalne wale size tak badha kar U-Net ke saare sizes, crops aur parameters nikaalo.**

```text
Input               Output
1                   18 20
14 19 1 2 1 3 0 1   14 16 4 4 4
                    2 4 431
```

Height 14 upar ke raaste mein khatam ho jaati hai, isliye 18 li gayi; width 19 se 20 bani. Dono taraf skip se 4 pixels katte hain, aur layers ke parameters ka jod 431 hai.

## Samasya samjho

- Height aur width do alag safar hain, rule ek hi hai.
- Crop farq ka aadha hai, kyunki wo dono taraf se kat-ta hai.
- Jodne ke baad level mein uske apne channels ke double hote hain.

> **Note:** Kisi level ka crop photo ke size par nirbhar nahi: us level ke neeche khoye pixels hamesha utne hi hote hain.

## Hal tak pahuncho

### Example 1: talaab ke liye do level ka network

Kernel 3, padding nahi, do levels, input 44. Skips 40 aur 16 hain, bottom 4. Upar: 8 ke saamne 16, crop 4, phir 4 bachta hai; 8 ke saamne 40, crop 16, aur output 4 hai.

**Kyun ye example?** Sabse upar ka crop, 16, neeche wale se bahut bada hai, aur ye aksar chaunkata hai.

### Brute force

Saari layers likho aur ek ke baad ek side unse guzaaro jab tak koi paas na ho jaaye. Yahan ye kaafi tez hai, kyunki bade photo mein chalne wali side 2^D se zyada door nahi hoti.

### Optimal

Neeche se shuru karo. Wo sabse chhota bottom dhoondho jo upar ke raaste ke baad bhi zinda ho, phir neeche ka raasta ulta chalo: block jitna ghatata hai utna jodo, double karo, aur aage. Isse pehli chalne wali side milti hai. Bottom mein ek pixel zyada yaani photo mein 2^D zyada, isliye us pehli side se upar ki taraf round karo.

## Code likho

Input padho, `unet_ledger` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(D) hai aur extra space O(D) hai.

Aam galti: 2^D ke multiple tak round karna. Bina padding ke chalne wali sides khiski hui hoti hain: classic network mein 572 chalta hai jabki wo 16 ka multiple nahi hai.

**Ek side ke peeche poore net mein chalo, aur likho ki har layer uske saath kya karti hai.**
