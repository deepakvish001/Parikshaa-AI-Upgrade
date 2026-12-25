## Samasya

**Aise path par zyada se zyada joints batao jisme ek sire se doosre tak pressure strictly girta hai.**

```text
Input           Output
7               5
5 3 8 2 4 7 9
```

Joint 9 se pressure 8, 5, 3, 2 jaata hai. Run pump house tak chadhti hai phir doosri taraf utarti hai.

## Samasya samjho

- Run tree ke apne sabse upar wale joint par ek baar mud sakti hai.
- Barabar pressure run tod deta hai.
- Girawat kisi bhi size ki ho sakti hai.

> **Note:** Mod ke dono taraf ulti disha chahiye: ek neeche jaate gire aur doosri badhe.

## Hal tak pahuncho

### Example 1: pump house ke neeche mod

`1 9 -1 5 20` lo. Pressure 9 wale joint ki pipes 5 aur 20 tak jaati hain. 9 se neeche 5 girta hai aur 20 badhta hai, to 20, 9, 5 padhna 3 joints ki girti run hai. Pump house ka pressure 1 hai aur upar se neeche 1, 9, 20 sirf badhta hai, ye bhi 3 joints. Jawab 3.

**Kyun ye example?** Isme ek mudne wali run bhi hai aur ek seedhi neeche jaane wali bhi.

### Brute force

Har joint se kam pressure wale padosi par kadam badhate jao aur gino. Ye har run aazmata hai, aur lambi line par O(n^2) hai.

### Optimal

Har joint apne parent ko do numbers deta hai: neeche jaati sabse lambi girte pressure wali chain, aur sabse lambi badhte pressure wali, dono khud ko gin kar. Child ki girti chain tabhi badhegi jab child chhota ho, aur badhti chain tabhi jab child bada ho. Joint par ek side ki girti arm aur doosri side ki badhti arm jodo, 1 jodo, aur best record karo. Har joint ek baar, O(n).

## Code likho

Input padho, `longestFallingRun` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-falling-pressure-pipe-run]]

Time complexity O(n) hai aur extra space O(h), h is the height hai.

Aam galti: disha dekhe bina dono sides ki sabse lambi arm jod dena. Do girti arms ek girti run nahi banati.

**Jab disha matter kare, har disha ke liye alag lambai lautao.**
