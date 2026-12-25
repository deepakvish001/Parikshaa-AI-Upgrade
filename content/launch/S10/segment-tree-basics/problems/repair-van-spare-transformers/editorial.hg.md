## Samasya

**Trips chalao jo range ke overloaded transformers badalti hain, zyada se zyada k, aur ginti aur kul load batao.**

```text
Input       Output
5 3         2 16
7 2 9 8 4   1 8
2 1 5 4 2   1 4
2 1 5 4 5
2 1 5 3 1
```

Pehli trip ko 8 se pehle 7 aur 9 milte hain, aur spares sirf 2 hain. To 8 agli trip ka wait karta hai.

## Samasya samjho

- Type 1 event ek load set karta hai.
- Trip left se right sirf `x` se strictly bade loads badalti hai.
- Badli hui jagah ka load 0 rehta hai jab tak type 1 event use na badle.

> **Note:** Trip lambi ho sakti hai aur kuch bhi na badle, to road par chalna bekaar mehnat hai.

## Hal tak pahuncho

### Example 1: chhe jagah

Loads 3, 8, 1, 9, 9, 2 lo, saari range par trip, limit 5 aur 2 spares. 5 se upar pehli value place 2 par 8 hai. Agli place 4 par 9. Spares khatam, to place 5 reh jaata hai. Jawab 2 aur 17.

**Kyun ye example?** Isse har swap ke baad search dobara shuru hona aur spares ki wajah se rukna dikhta hai.

### Brute force

Har trip me range par chalo. 20000 jagah aur 20000 trips matlab 40 crore steps.

### Optimal

Har block ka maximum rakho. `l` se `x` se bada pehla load dhoondhne ke liye us leaf se shuru karo. Jab tak block ka maximum `x` tak hai, right wale block par jao, jahan ho sake upar chadhte hue. Phir neeche utro, left child lo agar uska maximum `x` se bada hai. Us jagah ko 0 set karo, aur agli jagah se phir dhoondho. Load milne ke baad jagah ek hi baar badal sakti hai, to saari trips milkar `n + q` se zyada swaps nahi karti.

## Code likho

Input padho, `vanVisits` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:repair-van-spare-transformers-run]]

Time complexity O((n + q) · log n) hai aur extra space O(n) hai.

Aam galti: bhool jaana ki swap tree badalta hai. Wahi transformer dobara gina jaayega.

**Jab har element gine-chune baar hi hat sakta ho, to unhe ek-ek karke chhuo aur baaki tree se skip karo.**
