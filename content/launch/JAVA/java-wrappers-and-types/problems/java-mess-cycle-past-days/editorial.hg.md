## Samasya

**Koi din kis round aur slot mein aata hai, din zero se pehle bhi?**

```text
Input       Output
7 4         0 0
0 9 -1 -7   1 2
            -1 6
            -1 0
```

7 ke cycle mein din 9 ek poora round aur 2 din hai. Din -1 din 0 se theek pehle hai, isliye wo round -1 ka aakhri slot hai.

## Samasya samjho

- Slot kabhi negative nahi hota.
- Din 0 se pehle ke dino ke round negative hain.
- Din koi bhi `int` ho sakta hai.

> **Note:** jo din `m` ka poora multiple hai uska slot hamesha 0 hota hai.

## Hal tak pahuncho

### Example 1: beete dino mein jhaankna

`m = 5` aur din -8 lo. Round -1 mein din -5 se -1 hain, to round -2 mein din -10 se -6. Din -8 round -2 mein hai, aur wahan teesra din hai, slot 2. Check: -2 guna 5 plus 2 barabar -8.

**Kyun ye example?** isse dikhta hai ki round aur slot milkar din wapas dete hain.

### Brute force

Jab tak din negative hai, `m` baar baar jodo aur rounds gino. Minus do arab ke aas paas wale din aur chhote `m` ke liye ye bahut slow hai.

### Optimal

`Math.floorDiv` quotient ko neeche wale poore number par le jaata hai, aur `Math.floorMod` uske saath ka remainder deta hai, jo positive `m` ke liye 0 se `m-1` hota hai. Dono yahan har `int` par chalte hain.

## Code likho

Input padho, `slotOf` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: `/` aur `%` use karna. Java mein `-1 / 7` 0 hai aur `-1 % 7` -1 hai.

**Negative numbers wale cycle mein floorDiv aur floorMod use karo.**
