## Samasya

**Har player ko abhi ke score wale shard par rakho, aur ranks aur lists ka jawab ginti aur chhote reads se do.**

```text
Input             Output
14                2
0 100 500         asha:620 bilal:480
set asha 620      bilal:480 chandu:130 deepa:90
set bilal 480     3
set chandu 130    bilal:480 chandu:130 asha:95
set deepa 90      3 2 0
set esha 40       none
rank bilal
top 2
around chandu 1
set asha 95
rank asha
top 3
sizes
rank farhan
```

Shard 1 par `bilal` `chandu` se upar hai, aur shard 2 ki `asha` dono se pehle, isliye uska rank 1 + 1 + 0 = 2 hai. Uske girne ke baad shard 2 khaali hai aur top ek shard neeche se shuru hota hai.

## Samasya samjho

- Score wale shards board ke order me khade hain, isliye poora shard ya to player se pehle hai ya baad me.
- Jo shard poora pehle hai, uska sirf size kaam ka hai.
- Padosiyon ki khidki cut ke paar ja sakti hai, kai khaali shards ke paar bhi.

> **Note:** Barabar scores ka rank ek hota hai, position nahi. `higher` pehla deta hai, `place` doosra.

## Hal tak pahuncho

### Example 1: do khaali shards ke paar padosi

Cuts 0, 10, 20, 30 lo, `x` 35 aur `y` 5. `around(y, 1)` ke liye upar ke shards me 1 entry hai, isliye `y` ki position 1 hai. Khidki 0 se shuru hoti hai aur 2 entries chahti hai: shard 3 se `x`, shards 2 aur 1 se kuch nahi, shard 0 se `y`. Usne 2 entries padhi, aur 3 ki ijaazat thi.

**Kyun ye example?** Sirf player ke apne shard se poochne par `y` akela dikhta, jabki `x` theek upar wala hai.

### Brute force

Har sawaal par saare players ko sort karo. 3 crore players hon, to board kholne wale har insaan ke liye ye poora read hai.

### Optimal

Har player ka score yaad rakho, kyunki wahi batata hai ki purani entry kahan hai. Ek change ek `drop` aur ek `put` hai. Rank sizes aur ek `higher` ka jod hai. Ek helper, `window`, board ka koi bhi hissa padhta hai, isliye `top` aur `around` ko cuts ke liye apna code nahi chahiye.

## Code likho

Ek `Board` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(shards) shard calls per question hai aur extra space O(p) hai.

Aam galti: Girne ko kabhi kabhaar ki baat maan lena. Sirf naye shard par likho, to purani entry upar reh jaati hai aur player do jagah leta hai; neeche ka har rank tab 1 zyada hota hai.

**Score se kata board upar ke shards se ginti maangta hai, aur entries sirf wahan se jahan koi dekh raha hai.**
