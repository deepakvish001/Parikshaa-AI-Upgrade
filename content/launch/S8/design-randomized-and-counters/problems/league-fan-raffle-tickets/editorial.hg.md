## Samasya

**Raffle tickets becho, refund karo aur draw karo, jahan ek fan ke kai tickets ho sakte hain.**

```text
Input   Output
7       1
B 5     1
B 9     2
B 5     1
B 7     1
F 5     7
D 2     5
D 3
```

Line 5, 9, 5, 7 se place 2 wala ticket hatta hai, jo fan 5 ka naya ticket hai. Fan 7 ka ticket wahan aata hai. Phir draws 7 aur 5 dete hain.

## Samasya samjho

- `refund` khareedne ke kram se cancel karta hai, place se nahi.
- Tickets hilne ke baad fan ka naya ticket purane se pehle baitha ho sakta hai.
- Har ticket ek place hai, to zyada tickets matlab zyada chance.

> **Note:** Ticket hilne ka niyam line tay karta hai, isliye har draw ka ek hi jawab hai.

## Hal tak pahuncho

### Example 1: hila hua ticket

Fans 3, 4, 4 isi kram me khareedte hain, line 3, 4, 4. Fan 3 refund karta hai: fan 4 ka aakhri ticket place 0 par aata hai, line 4, 4. Uska naya ticket ab place 0 par hai. Fan 4 ka refund place 0 hatata hai, doosra ticket wahan aata hai, line 4.

**Kyun ye example?** Isse dikhta hai ki naya ticket fan ki aakhri place nahi hota.

### Brute force

Har ticket par khareedne ka number rakho aur har refund par line scan karo. 80000 calls me ye billions steps hai.

### Optimal

Har fan ko uske tickets ki places ki list do, khareedne ke kram me, to sabse naya list ke aakhir me hai. Line ka har ticket apna owner aur us list me apna index rakhta hai. Refund par fan ki aakhri place p pop karo. Line ka aakhri ticket utaaro. Agar p ab bhi line ke andar hai, to wo ticket p par rakho aur uske owner ki list ki `depth` wali entry p kar do. Koi search nahi chahiye. Buy bas dono me append karta hai.

## Code likho

Ek `FanRaffle` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:league-fan-raffle-tickets-run]]

Time complexity O(1) average per call hai aur extra space O(q) hai.

Aam galti: fan ki koi bhi place cancel kar dena, ya hile ticket ki entry theek karna bhool jaana.

**Duplicates ho to hilne wale item ko pata ho ki kaunsi entry uski taraf ishara karti thi.**
