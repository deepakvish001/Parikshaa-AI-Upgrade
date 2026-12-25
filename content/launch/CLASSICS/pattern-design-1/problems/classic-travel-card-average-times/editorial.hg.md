## Samasya

**Taps ka hisaab rakho aur do stations ke beech average ride time batao.**

```text
Input              Output
8                  14.500000
in 7 gandhi 3      10.000000
in 9 gandhi 5
out 7 bazar 15
out 9 bazar 22
avg gandhi bazar
in 7 bazar 30
out 7 gandhi 40
avg bazar gandhi
```

Cards 7 aur 9 gandhi se bazar 12 aur 17 seconds me jaate hain, to average 29 / 2 = 14.5 hai. Phir card 7 10 seconds me wapas aata hai, jo doosri direction me ginta hai.

## Samasya samjho

- `in` aur `out` sirf yaad rakhi cheezein badalte hain, kuch print nahi karte.
- `avg from to` sirf usi direction ki poori rides ginta hai.
- Ek card kai baar ride kar sakta hai, ek ke baad ek.

> **Note:** Bahar nikalne ke baad wahi card number dobara use ho sakta hai.

## Hal tak pahuncho

### Example 1: do riders jinki rides overlap karti hain

Card 1 time 100 par lake me ghusta hai aur card 2 time 101 par. Card 2 fort par 105 par nikalta hai: ride 4 ki. Card 1 fort par 111 par nikalta hai: ride 11 ki. Ab jodi lake se fort ka total 15 aur count 2 hai, to average 7.5.

**Kyun ye example?** Jo pehle ghusa wo baad me nikla, to simple queue taps ko galat jod degi. Jodi card number se hi banegi.

### Brute force

Har poori ride list me rakho aur har sawaal par poori list dekho. Hazaaron rides aur sawaalon par ye karodon steps hain.

### Optimal

Average ke liye sirf total aur count chahiye. Ek map rakho card se uski khuli ride ke station aur time ka. Card nikle to entry hatao, time nikaalo aur jodi (from, to) ke total aur count me jodo. Phir sawaal ek lookup aur ek division hai. Har line average O(1) leti hai.

## Code likho

Input padho, `average` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-travel-card-average-ti-run]]

Time complexity O(1) per line, O(q) in all hai aur extra space O(q) hai.

Aam galti: total ko 32-bit int me rakhna. Kuch bahut lambi rides hi 2147483647 paar kar deti hain aur average bekaar ho jaata hai.

**History nahi, sum aur count rakho.**
