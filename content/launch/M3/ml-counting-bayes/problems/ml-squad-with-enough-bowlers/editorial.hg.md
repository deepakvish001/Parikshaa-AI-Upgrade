## Samasya

**Us program ko theek karo jo `k` players ki random squad mein kam se kam `least` bowlers hone ka chance nikaalta hai.**

```text
Input     Output
3         0.700000000
5 2 2 1   0.500000000
6 3 1 1   0.000000000
6 4 6 5
```

5 players se 10 jodiyan banti hain. Jo 3 players bowling nahi karte unki 3 jodiyon mein koi bowler nahi, isliye chance 7/10 hai. Kharab program 0.64 batata hai.

## Samasya samjho

- `k` players ke saare groups ka chance barabar hai, aur koi do baar nahi nikalta.
- "Kam se kam" ka matlab hai ki bowlers ki badi ginti bhi gini jaayegi.
- `least` camp ke bowlers se zyada ho sakta hai: tab chance 0 hai.

> **Note:** Jab squad camp ka bahut chhota hissa ho to starter lagbhag sahi hota hai, isliye aisi galti lambe samay tak chhupi reh sakti hai.

## Hal tak pahuncho

### Example 1: 6 players ka camp

6 players, 2 bowlers, 3 ki squad aur kam se kam 1 bowler lo. Kul 20 squads hain. 1 bowler ke saath: 2 · 6 = 12. 2 bowlers ke saath: 1 · 4 = 4. Chance 16/20 = 0.8 hai.

**Kyun ye example?** Ye itna chhota hai ki saari squads kaagaz par likh kar jaanch sakte ho.

### Brute force

Ek ek naam nikaalo aur ab tak ki har ginti ka exact chance saath rakho. Sahi hai, par bade camp mein fractions bahut lambe ho jaate hain.

### Optimal

Starter har draw mein bowlers ka hissa ek jaisa rakhta hai, jaise har naam wapas thaile mein gaya ho. Iski jagah groups gino: bowlers chunne ke tareeke guna baaki chunne ke tareeke, saare groups se bhaag. Log factorials lo taaki overflow na ho, aur sirf possible ginti jodo.

## Code likho

Input padho, `enough_bowlers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Neeche ki limit chhod dena. Agar sirf 2 players bowling nahi karte, to 6 ki squad mein aise 3 nahi ho sakte.

**Pehle poocho ki nikli hui cheez wapas jaati hai ya nahi; formula isi par tika hai.**
