## Samasya

**Kaunsa decorator har arguments set ke liye function sirf ek baar chalata hai, jab wo jawab de sake?**

```text
Input   Output
3       3 4 0 0
W 3     3 4 0 0
W 3     23 4 1 0
F 2 5
```

Pehla `ways(3)` body chaar baar chalata hai, 3, 2, 1 aur 0 ke liye. Doosre ko jawab stored milta hai. Fare ek baar chalta hai.

## Samasya samjho

- Ginti body ka har asli run dikhati hai.
- `ways` apne decorated naam ko call karta hai, to andar ki calls bhi cache use karti hain.
- Raise karne wali call kuch peeche nahi chhodti.

> **Note:** yahan bahut jawab `0` hain, aur unhe baaki jaisa hi yaad rakhna hai.

## Hal tak pahuncho

### Example 1: ek zero jawab

`fare(4, 4)` do baar poochho. Pehli baar `(4, 4)` key nahi hai, to body chalti hai aur `0` store hota hai. Doosri baar key maujood hai, aur `0` bina run ke milta hai. `if not cache.get(args)` jaisa test body phir chala deta.

**Kyun ye example?** ye "koi jawab stored nahi" aur "stored jawab zero hai" ko alag karta hai.

### Brute force

Har function har baar call karo. Jawab sahi aate hain par ginti nahi, aur bina stored values ke `ways(300)` itni calls karta ki koi computer khatam na kare.

### Optimal

`memo` ke andar dictionary banao, to har decorated function ki apni hogi. Key `args` tuple hai, jo order rakhta hai. Key na ho to `fn` call karke result store karo; exception store se pehle hi nikal jaati hai. Stored value return karo.

## Code likho

Input padho, `memo` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q + n) hai aur extra space O(q + n) hai.

Aam galti: sab functions ke liye ek dictionary; phir `ways(4)` aur `bay(4)` ek hi key share karte hain.

**Poore argument tuple se cache karo, har function ka apna cache.**
