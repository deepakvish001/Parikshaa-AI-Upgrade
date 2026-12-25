## Samasya

**Wo sabse kam range batao jisse corridor ke `k` docks har drop point tak pahunch sakein.**

```text
Input   Output
3 1     5.000000000
0 3
8 3
4 0
```

4 par dock dono upar wale points se theek 5 door hai, to 5 kaafi hai, aur ek dock se isse kam nahi chalta.

## Samasya samjho

- `(x[i], y[i])` ek drop point hai; docks sirf `y = 0` par lagte hain.
- Ek dock kai points sambhal sakta hai.
- `R` kabhi sabse bade `y[i]` se kam nahi ho sakta.

> **Note:** Docks ki positions print nahi karni.

## Hal tak pahuncho

### Example 1: do points aur ek dock

(0, 0) aur (6, 4) lo, ek dock. R = 4 par pehla -4 se 4 tak dock allow karta hai aur doosra sirf 6 par, to milte nahi. R = 4.5 par doosra lagbhag 3.9 se 8.1 tak allow karta hai, jo -4.5 se 4.5 se milta hai. Jawab 4.3 se thoda upar hai.

**Kyun ye example?** Isse dikhta hai ki same range par upar wale point ka interval chhota hota hai.

### Brute force

Points ko group karne ka har tareeka try karo aur har group ka best dock nikalo. Das points ke baad groupings ki ginti phat jaati hai.

### Optimal

Range R chalti hai to har badi range bhi chalti hai, isliye R bisect karo. Fixed R par point i tab safe hai jab koi dock uske x se `sqrt(R² − y²)` ke andar ho. Ab in intervals ko chhoone wale sabse kam points chahiye. Right end se sort karo. Pehla interval lo, uske right end par dock lagao, aur us se pehle ya wahin shuru hone wale sab intervals chhod do. Ginti ko k se compare karo.

## Code likho

Input padho, `minRange` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:charging-docks-along-the-corri-run]]

Time complexity O(n log n · 55) hai aur extra space O(n) hai.

Aam galti: points ko x ke kram me sweep karna. Upar wale point ka interval chhota hota hai, to baad wala point pehle khatam ho sakta hai.

**Radius fix karo, points ko intervals banao, aur right end se unhe chhedo.**
