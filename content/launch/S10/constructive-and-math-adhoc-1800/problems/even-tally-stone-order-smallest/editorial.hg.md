## Samasya

**Baat 1 se n ko aise kram me rakho ki theek q chalte totals even hon, aur aisa sabse chhota kram lo.**

```text
Input   Output
6 1     1 2 3 5 4 6
```

q = 1 par kram 1, 2, 3 se shuru hota hai, jisse ek even total banta hai. Aage 4 lene se doosra banta, to pehle 5 aata hai.

## Samasya samjho

- Har baat theek ek baar use hota hai.
- Likha total ab tak rakhe sab baaton ka jod hai.
- Sabse chhota kram sabse pehli position se tay hota hai.

> **Note:** Ginti ke liye baat ki sirf parity matter karti hai, to sirf sabse chhota bacha odd ya even hi chuna ja sakta hai.

## Hal tak pahuncho

### Example 1: ginti jo odd baat akele tay karte hain

n = 4 lo, odd baat 1 aur 3. Even total se pehla odd baat use odd karta hai aur doosra phir even. To theek ek odd baat even total par khatam hota hai. Do even baat har ek even ya odd total wali jagah baith sakte hain, yaani 0, 1 ya 2 jodte hain. To q 1, 2 ya 3 ho sakta hai, 0 aur 4 namumkin.

**Kyun ye example?** Isse dikhta hai ki mumkin ginti bina chhed ki range hai.

### Brute force

Saare kram badhte order me try karo aur pehle sahi par ruko. Ye n factorial kram hain, sirf 8 baat tak theek.

### Optimal

Odd baat kram ko alternate parity wale blocks me kaatte hain. Parity p se o odd baat akele (o+p)//2 even totals banate hain. Har even baat ek jodta hai agar uska block even hai, warna kuch nahi. Jab tak odd baat bacha hai, dono tarah ke block hain, to even baat 0 se e tak koi bhi ginti jod sakte hain. Odd khatam ho to e ya 0. To state turant check hoti hai. Har step par agle odd aur agle even me se chhota try karo, check fail ho to doosra.

## Code likho

Input padho, `stoneOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:even-tally-stone-order-smalles-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Sirf ye check karna ki baaki even totals ke liye baat kaafi bache hain.

**Feasibility ek simple range ho to greedy sabse chhota jawab deta hai.**
