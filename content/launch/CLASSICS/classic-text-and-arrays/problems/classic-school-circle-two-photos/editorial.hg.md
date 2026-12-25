## Samasya

**Batao ki letters ke gole ki do readings ek hi gole ki ho sakti hain ya nahi.**

```text
Input   Output
rrgby   YES
gbyrr
```

Pehla note `rrgby` hai. Uske teesre letter se shuru karo to `gbyrr` milta hai, jo doosra note hai.

## Samasya samjho

- Note yaani gole ko kisi student se ek baar clockwise padhna.
- Alag length ke do notes alag golon ke hain.
- Gole ko ulta padhna allowed nahi hai.

> **Note:** n letters ke gole ki zyada se zyada n readings hoti hain.

## Hal tak pahuncho

### Example 1: chaar badges ka ek gola

`a = pqrs` aur `b = rspq` lo. Do baar likhne par `a` banta hai `pqrspqrs`. Tukda `rspq` uske teesre letter se shuru hota hai, to jawab YES hai. `b = prqs` ke liye aisa koi tukda nahi.

**Kyun ye example?** Isse dikhta hai ki end se ghoom kar aane wali reading doubled string me kahan baithti hai.

### Brute force

`a` ka har rotation banao aur `b` se milao. 200000 tak rotations, har ek 200000 letters ka, yaani kareeb 40 billion steps, jo bahut slow hai.

### Optimal

`a` ka har rotation `a + a` ke andar length n ka ek tukda hai, aur aisa har tukda ek rotation hai. Isliye pehle lengths check karo, phir `b` ko `a + a` me dhoondho. Seedha search baar baar peeche ja sakta hai, to `b` ka prefix function banao aur text par ek hi baar chalo. Ye O(n) time leta hai.

## Code likho

Input padho, `sameCircle` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-school-circle-two-phot-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: lengths check kiye bina search karna, jisse gole ka chhota tukda bhi pass ho jaata hai.

**Rotation, do baar likhi string ka substring hota hai.**
