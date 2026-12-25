## Samasya

**Sabse chhota opening cash batao jisse drawer kabhi zero se neeche na jaye, jab ek withdrawal mana kar sakte hain.**

```text
Input       Output
4           3
-3 5 -8 4
```

Totals -3, 2, -6, -2 hain, to bina mana kiye 6 chahiye. 8 mana karne par -3, 2, 2, 6 bante hain, to 3 kaafi hai.

## Samasya samjho

- Jawab sirf sabse chhote running total se tay hota hai, aakhri total se kabhi nahi.
- Deposit mana karna allowed nahi, aur usse fayda bhi nahi hota.
- Totals 32-bit range se bahar ja sakte hain, isliye 64-bit numbers lo.

> **Note:** Sabse bada withdrawal mana karna sahi lagta hai, par der se aane wala bada withdrawal lowest point ko chhu bhi nahi sakta.

## Hal tak pahuncho

### Example 1: der se aaya bada withdrawal

-5, 3, -6 lo. Totals -5, -2, -8 hain. 6 mana karne par lowest total -5 rehta hai. 5 mana karne par totals 0, 3, -3 hote hain, yani lowest -3. To chhota withdrawal mana karna sahi hai.

**Kyun ye example?** Yahan sabse bada withdrawal galat choice hai, isse dikhta hai ki har ek ko check karna padta hai.

### Brute force

Har withdrawal ko baari se mana karke poori list dobara chalao. 100000 requests par ye karib 10^10 steps hai.

### Optimal

Agar request i mana ho, to i se pehle ke totals nahi badalte. i se aage ka har total mana ki hui amount se upar uth jaata hai. Isliye naya lowest point do numbers me se chhota hai: i se pehle ka sabse chhota total, aur i se end tak ka sabse chhota total jisme wo amount judi ho. Pehla aage chalte hue rakhte hain. Doosra suffix minimum hai jo ek baar banta hai. Best choice lo, aur kuch mana na karne wali choice bhi.

## Code likho

Input padho, `openingCash` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:counter-opening-cash-refuse-on-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: mana karne wala withdrawal andaaze se chunna, jaise sabse bada ya pehli baar paisa kam karne wala.

**Ek element hatane se poora suffix khisak jaata hai, isliye prefix aur suffix minima har choice ka jawab turant dete hain.**
