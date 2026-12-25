## Samasya

**Tree ki har depth ke numbers ka jod do.**

```text
Input       Output
5           5 11 11
5 9 2 7 4
```

Pehle joint par 5 baaltiyan hain. Uske neeche 9 aur 2, to depth 1 ka total 11. 9 ke neeche 7 aur 4, to depth 2 ka total 11.

## Samasya samjho

- Har number ek joint ki baaltiyon ki ginti hai.
- `-1` yaani us side pipe nahi.
- Jis depth par joint hai, us har depth ka ek total jawab me hota hai.

> **Note:** Queue joints ko unki depth ke kram me deti hai, isliye pehle gin lo to do depth aapas me nahi milti.

## Hal tak pahuncho

### Example 1: ek chhoti line jisme ek fork hai

`2 3 4 -1 1` lo. Depth 0 par 2. Depth 1 par 3 aur 4, to 7. Unke neeche sirf 1 hai, jo 3 ka right child hai, to depth 2 ka total 1. Jawab: 2 7 1.

**Kyun ye example?** Aakhri depth par bas ek joint hai, jo check karta hai ki chhoti row bhi gini jaati hai.

### Brute force

Tree par kisi bhi tareeke se chalo, har joint ki depth yaad rakho, aur depth wali table me jodo. Kaam karta hai, par depth saath lekar chalna padta hai.

### Optimal

Pehle joint ko queue me daalo. Jab tak queue khaali nahi, dekho usme kitne joint hain. Wahi ek poori depth hai. Theek utne nikaalo, unke numbers jodo, aur unke children peeche daalo. Total rakho aur dohraao. Har joint ek baar andar aur ek baar bahar hota hai.

## Code likho

Input padho, `depthTotals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:water-used-at-each-pipe-depth-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: loop ke andar queue ki length dobara padhna. Children daalte hi wo badh jaati hai aur do depth mil jaati hain.

**Nayi depth shuru karne se pehle queue ka size pakka kar lo.**
