## Samasya

**Pointer aur length wale view ko chhota kaise karte ho, sirf maujood positions rakhkar?**

```text
Input       Output
5 3         1 3 9
4 9 2 7 5   1 2 9
C 1 3       0 5 9
C -1 3
R
```

Pehli request view `9 2 7` deti hai, jo 1 se shuru hota hai. Doosri us view ki positions -1 se 1 maangti hai; sirf 0 aur 1 maujood hain, isliye `9 2` bachta hai. `R` poori row wapas laata hai.

## Samasya samjho

- Request ki positions current view ke andar gini jaati hain, row ke andar nahi.
- Jo positions hain hi nahi wo aage aur peeche dono taraf se hat jaati hain.

> **Note:** khaali view ka bhi ek pakka start hota hai, isliye length 0 ho tab bhi pointer sahi hona chahiye.

## Hal tak pahuncho

### Example 1: bahut jaldi shuru hone wali request

Chaar crates ka view lo aur request `-1 3`. Maangi positions -1, 0 aur 1 hain, to pehli position -1 hai aur end 2. Pehli ko 0 par clip karo aur end 2 rehne do, kyunki wo 0 se 4 ke andar hai. Naya view purana pointer plus 0 hai aur length 2.

**Kyun ye example?** start ko 0 par laane se count 3 nahi bacha; ek maangi hui position hamesha ke liye chali gayi.

### Brute force

View ki har position dekho aur range wali rakho. Ye sahi hai, par poore view par chalta hai aur C mein positions ki copy chahiye hogi.

### Optimal

`lo = from` aur `hi = from + count` nikalo. In limits mein ye jod `int` ke andar rehta hai. `lo` ko 0 se `v.len` mein dhakelo, `hi` ko `v.len` tak kaato, aur agar wo `lo` se neeche gira to use utna hi kar do. Naya view `v.p + lo` hai aur length `hi - lo`. Koi crate copy nahi hota, isliye view ke andar view muft hai. `heaviest` pointer ko `v.p` se `v.p + v.len` tak chalata hai; aakhri element ke ek aage pahunchna allowed hai, use padhna nahi.

## Code likho

Input padho, `clip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(1) hai.

Aam galti: negative `from` ko pehle 0 karna aur baad mein `count` jodna, jisse maange se zyada crates mil jaate hain.

**Range ke dono ends ko alag clip karo, phir unka farq lo.**
