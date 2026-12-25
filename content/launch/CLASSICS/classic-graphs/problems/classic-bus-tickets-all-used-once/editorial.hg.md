## Samasya

**`depot` se shuru karke har ticket ek baar use karo aur alphabetically pehla safar do.**

```text
Input         Output
5             depot fort depot mela bazar depot
depot mela
depot fort
fort depot
mela bazar
bazar depot
```

`depot` se `fort`, `mela` se chhota hai. `fort` wapas `depot` laata hai, phir `mela`, `bazar` aur `depot` baaki tickets use karte hain.

## Samasya samjho

- Har ticket ek directed edge hai, aur har stop ek node.
- Har edge ek baar use hota hai, par node kai baar aa sakta hai.
- Same tickets alag edges hain.

> **Note:** Safar ka vaada hai, to failure kabhi report nahi karna.

## Hal tak pahuncho

### Example 1: alphabet me pehla stop hi dead end hai

Tickets: `depot` se `a`, `depot` se `b`, `b` se `depot`. Pehle `a` par jaane se safar khatam ho jaata hai aur do tickets bach jaate hain. Walk `a` par jaata hai, wahan koi ticket nahi milta, to `a` sabse pehle finished likha jaata hai. Phir wapas `depot` par aakar `b` aur `depot` jaata hai. Finished list ulti padho to `depot b depot a` milta hai.

**Kyun ye example?** Yahi wo case hai jahan sabse chhota choice aakhir me aana chahiye.

### Brute force

Tickets alphabetical order me try karo aur atakne par ride wapas lo. Pehla poora safar hi jawab hai, par tries factorial ki tarah badh sakti hain, 50000 tickets ke liye bahut slow.

### Optimal

Har stop ke destinations sorted rakho, aur current path ka ek stack rakho. Top wale stop se sabse chhota unused ticket lo aur uska end push karo. Ticket na bache to stop ko pop karke finished list me daalo. Jahan pehli baar ataktey ho wo safar ka end hi hoga, isliye wo pehle likha jaata hai. Har side loop apne shuru wale stop se pehle finish hota hai, to ulta karne par sahi jagah baithta hai. Har ticket ek baar use hota hai, aur sabse mehnga kaam sorting hai.

## Code likho

Input padho, `planTrip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-bus-tickets-all-used-o-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Stop par pahunchte hi use answer me likh dena. Ye tab tak chalta hai jab tak sabse chhota stop dead end na ho.

**Har edge wale path me nodes peeche aate waqt likho, phir ulta karo.**
