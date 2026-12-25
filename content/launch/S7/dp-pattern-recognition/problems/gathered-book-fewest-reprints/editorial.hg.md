## Samasya

**c ke kam se kam letters badlo, taaki c, a aur b ka aisa merge ban jaye jisme dono ka kram bana rahe.**

```text
Input   Output
ab      1
cd
acxd
```

Stack acxd, acbd se sirf ek panne me alag hai, aur acbd, ab aur cd ka merge hai.

## Samasya samjho

- Dono gaddiyan poori khatam honi chahiye.
- Gaddi ke andar ka kram kabhi nahi badalta.
- Ek reprint stack ka ek letter badalta hai.

> **Note:** `i + j` panno ke baad sirf `i` aur `j` matter karte hain. Wahan tak kaise pahunche, ye nahi.

## Hal tak pahuncho

### Example 1: do gaddiyan jo ek jaisi shuru hoti hain

Gaddiyan ab aur ac aur stack acab lo. Pehli gaddi se a lena sahi lagta hai, par phir c nahi aa sakta. Doosri gaddi se a aur c, phir ab lo, to koi reprint nahi.

**Kyun ye example?** Dono ke upar wale panne pehle panne se milte hain, isliye jaldi pakki choice mehngi pad sakti hai.

### Brute force

Panne uthane ka har kram try karo. Har gaddi me 1000 panne hon to kram ginti se bahar hain.

### Optimal

`cost(i, j)` ko pehle `i + j` panno ke sabse kam reprints maano, jisme a se `i` aur b se `j` aaye. Aakhri panna a se aaya ya b se. Sasta wala lo aur uska letter `c` se alag ho to 1 jodo. Table ki ek row kaafi hai.

## Code likho

Input padho, `fewestReprints` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:gathered-book-fewest-reprints-run]]

Time complexity O(|a| · |b|) hai aur extra space O(|b|) hai.

Aam galti: match hote hi pehli gaddi se le lena. Dono choice khuli rakhni hoti hain.

**Do sequences ko merge karna unki do lambaiyon wale grid par chalna hai.**
