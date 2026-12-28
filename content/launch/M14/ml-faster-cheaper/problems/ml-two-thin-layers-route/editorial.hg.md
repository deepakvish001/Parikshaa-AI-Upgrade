## Samasya

**Layers ka sabse patla pair dhoondho jo `W` ki kaafi kareeb copy ho, aur batao ki kaam bachta hai ya nahi.**

```text
Input        Output
2            1 0 20 0.600000
2 2 0.7 5    1 1 70 0.000000
4 0
0 3
3 4 0.1 10
1 2 0 1
2 4 0 2
3 6 0 3
```

Diagonal par 4 aur 3 wali matrix ka size 5 hai. Width 1 4 ko rakhti hai aur 3 chhodti hai, isliye error 0.6 hai.

## Samasya samjho

- `k` do patli layers ke beech ki width hai.
- Error `W` ke apne size ke hisaab se naapa jaata hai.
- Bachat alag sawaal hai: pair kareeb hokar bhi mehnga ho sakta hai.

> **Note:** Rank `k` ki sabse achhi copy Eckart aur Young ka jaana maana result hai.

## Hal tak pahuncho

### Example 1: 4 by 6 ki layer

Maan lo taakat 6, 3, 2 hain. Squares ka sum 49 hai, isliye size 7 hai. Width 1 par 13 ka root bata 7 bachta hai, lagbhag 0.515. Width 2 par 2 bata 7, lagbhag 0.286. eps 0.3 ho to jawab width 2 hai. Har input par kharch 2 · 10 = 20 hai, 24 se kam.

**Kyun ye example?** Do kamzor taakat ek saath ginti mein aati hain, isliye sirf 3 dekhne par 0.515 nahi, 0.43 milta.

### Brute force

Har width ke liye `A` aur `B` ko bahut saare rounds mein fit karo. Ye dheema hai, aur har width par phir se shuru karna padta hai.

### Optimal

Singular value decomposition `W` ko right angle wali layers mein likhta hai, taakat ke kram mein. Right angle ki wajah se squared sizes seedhe jud jaate hain. Isliye width `k` ka squared error jagah `k` ke baad ke squares ka sum hai. Kamzor sire se ek running sum saari widths ke errors deta hai. Pehli jo chale wo lo, taakat ko `A` mein daalo, aur dono kharch compare karo.

## Code likho

Input padho, `thin_pair` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m n min(m, n)) hai aur extra space O(m n) hai.

Aam galti: Root bhool jaana. Squares ka hissa error se bahut tez girta hai, isliye width bahut chhoti nikalti hai.

**Ek decomposition har width ki keemat ek saath dikha deta hai.**
