## Samasya

**Wo diye gino jinhe usi ray ka koi paas wala diya nahi chhupata.**

```text
Input     Output
5         4
1 1 3
2 2 3
3 3 5
-1 -1 2
2 1 1
```

Teen diye `(1, 1)` wali ray par hain, aur beech wala chhupa hai. `(-1, -1)` aur `(2, 1)` ke diyon ki apni rays hain. To 4 diye dikhte hain.

## Samasya samjho

- Ek doosre par sirf darwaze se same ray wale diye asar karte hain.
- Paas wala diya door wale ko tab chhupata hai jab wo barabar ya usse ooncha ho.
- Heights judti nahi: ek kaafi ooncha diya hi bahut hai.

> **Note:** Ulti directions alag rays hain.

## Hal tak pahuncho

### Example 1: ek ray par chaar diye

Paas se door heights 4, 2, 4, 7 maano. Pehla diya dikhta hai. Doosra 4 se chhota hai, to chhupa. Teesra 4 ke barabar hai, to wo bhi chhupa. Chautha 4 se ooncha hai aur dikhta hai. Kul 2 diye.

**Kyun ye example?** Isse dikhta hai ki ab tak ke sabse oonche se milana hai, bas aage wale diye se nahi.

### Brute force

Diyon ka har pair jaancho: same line, same taraf, paas me aur kam se kam utna ooncha. 25000 diyon par ye karodon tests hain.

### Optimal

`g = gcd(|x|, |y|)` lo. Pair `(x / g, y / g)` ray ko exact naam deta hai, aur ek ray par chhota `g` matlab paas wala diya. Pair se aur phir `g` se sort karo. List par chalo, har nayi ray par sabse oonchi height reset karo, aur diya tab gino jab uski height ab tak ki sabse oonchi se badi ho.

## Code likho

Input padho, `countSeen` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:diyas-seen-from-temple-door-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `atan2` ya decimal slope ko key banana. `(1000000000, 999999999)` aur `(999999999, 999999998)` ki rays ke beech ka angle double ke liye bahut chhota hai.

**Reduced integer pair ek exact direction hai.**
