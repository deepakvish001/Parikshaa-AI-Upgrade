## Samasya

**Batao scorer kitne picks karta hai aur rukne par line kaisi dikhti hai.**

```text
Input         Output
5             10
2 -5 4 -3 6   1 1 0 1 1
```

Chalte totals 2, -3, 1, -2 aur 4 hain. Aakhri total kabhi nahi hilta. Pehle chaar apne sizes ke sorted order 1, 2, 2, 3 par khatam hote hain, aur wahan pahunchne me 10 picks lagte hain.

## Samasya samjho

- Pick sirf pehle `n - 1` cards me se kisi negative card par ho sakta hai.
- Picks ka order koi bhi ho, jawab wahi rehta hai.
- Picks ki ginti `10^10` ke paas ja sakti hai, isliye 64 bit chahiye.

> **Note:** Neeche "total" ka matlab hai card 1 se kisi jagah tak ke cards ka sum.

## Hal tak pahuncho

### Example 1: teen cards

-2, -1, 5 lo. Totals -2, -3, 2 hain. Card 1 chunne par 2, -5, 5 milta hai, totals 2, -3, 2. Card 2 chunne par -3, 5, 0 milta hai. Card 1 phir chunne par 3, -1, 0 milta hai. Card 2 chunne par 2, 1, -1 milta hai. Ye 4 picks hue.

**Kyun ye example?** Isme dono tarah ke pick aate hain, to totals ka swap aur sign ka badalna dono dikhte hain.

### Brute force

Niyam ko pick dar pick chalao. Har khoj aur update me `n` tak steps lagte hain, aur picks paanch billion ya usse zyada ho sakte hain.

### Optimal

Beech ke card ka pick uske aas paas ke do totals ko swap karta hai, aur tabhi jab bayan wala bada ho. Card 1 ka pick pehle total ko negative se positive karta hai. To pair `i < j` ko ek baar bura bolo agar `Pi > Pj` ho, aur ek baar aur agar `Pi + Pj < 0` ho. Negative total bhi ek baar bura hai. Har pick theek ek buri cheez hataata hai, chahe koi bhi card chuno. Jab kuch bura nahi bachta, totals non-negative aur sorted hote hain. Isliye buri cheezon ki ginti hi picks ki ginti hai. Use Fenwick tree se ek pass me gino, sizes sort karo, aur differences lo.

## Code likho

Input padho, `settleCards` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-scorer-cards-turn-minus-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: card 1 ka khaas niyam bhool kar sirf galat order wale pairs ginna.

**Jab koi move uljha lage, to wo quantity dhoondo jisme wo bahut chhota badlav hai.**
