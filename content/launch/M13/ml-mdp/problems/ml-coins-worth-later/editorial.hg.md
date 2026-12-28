## Samasya

**Har turn ke liye uske coins aur usi game ke baad ke saare coins jodo; coin jitne turn door hai, uski keemat utni kam.**

```text
Input        Output
2            4.000000 4.000000 0.000000 0.000000 6.000000
5 0.5000     7.000000 2.000000 4.000000
2 4 0 -3 6
0 0 1 0 0
3 1.0000
5 -2 4
0 0 1
```

Turn 1 mein abhi 2 coins hain aur ek turn baad 4 coins aadhi keemat par, isliye 4. Turn 3 game ko 0 coins par band karta hai, aur uske baad ke turns doosre game ke hain.

## Samasya samjho

- `ends` aakhri turn ko hi mark karta hai, isliye uske coins usi game ke hain.
- Log ke ant mein khula game wahin tak gina jaata hai jahan tak likha hai.
- Coins poore numbers hain par keemat mein fraction aata hai, isliye jawab ko apna float array chahiye.

> **Note:** `gamma` 0 ke paas ho to player sirf aaj dekhta hai, 1 ke paas ho to intezaar karta hai. Chapter ke aage ke saare tareeke isi sum ko bada karne ki koshish karte hain.

## Hal tak pahuncho

### Example 1: teen turn ka game

Coins 10, 0, 20 aur `gamma` 0.1. Aakhri turn ki keemat 20. Beech wale ki 0 + 0.1 × 20 = 2. Pehle ki 10 + 0.1 × 2 = 10.2.

**Kyun ye example?** Pehle turn ko sirf padosi ka 2 chahiye, uske peeche ke coins nahi.

### Brute force

Har turn se uske game ke ant tak chalo aur jodo. 20,000 turn ke ek game mein lagbhag 200 million jod lagte hain.

### Optimal

Pehle term ko chhod kar sab mein se `gamma` bahar nikalo: jo bacha wo theek agle turn ki keemat hai. Isliye aakhri turn se pehle turn tak chalo aur ek number saath rakho. Jo turn game band karta hai, wahan pehle use 0 karo. Har turn par ek guna aur ek jod lagta hai.

## Code likho

Input padho, `worth_now` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Band karne wale turn ko jodne ke baad number ko 0 karna. Tab wo turn apne hi game se kat jaata hai.

**Ulta chalo, agle turn ki keemat saath rakho, aur jahan game band ho wahan use chhod do.**
