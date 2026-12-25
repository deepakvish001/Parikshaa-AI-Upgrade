## Samasya

**Batao kitne hours me kam se kam n logon ko result pata hoga, jab har hour jaanne walon aur k me se chhota judta hai.**

```text
Input    Output
3        6
20 1 4   5
26 3 5   3
8 1 8
```

Pehle sawaal me 1 insaan 2 aur phir 4 banta hai. Uske baad har hour 4 judte hain, to baaki 16 ko 4 hours lagte hain. Kul 6 hours.

## Samasya samjho

- Hour 0 par `s` log jaante hain.
- Har hour `min(known, k)` naye log judte hain.
- Kam se kam `n` chahiye, to aadha bhara aakhri hour bhi ginta hai.

> **Note:** n 10^15 tak hai aur k 1 ho sakta hai, to har hour simulate karna namumkin hai.

## Hal tak pahuncho

### Example 1: chhota cap jo rok lagata hai

n = 30, s = 2, k = 6 lo. Ginti 2 hours me 2, 4, 8 hoti hai. Ab wo kam se kam 6 hai, to har hour 6 judte hain. 22 log bache, aur 22 / 6 ko upar round karne par 4. Jawab 6.

**Kyun ye example?** Isme doubling se jodne par badalna aur aadha bhara aakhri hour dono dikhte hain.

### Brute force

Ek-ek hour jodo. n = 10^15 aur k = 1 par ye 10^15 hours hain.

### Optimal

Jab tak ginti k se kam hai, har insaan ek aur ko batata hai, to ginti double hoti hai. Kam se kam 1 se shuru karke 10^9 wale k tak zyada se zyada 30 doublings lagti hain. Ginti k ya usse zyada ho jaye to cap tay karta hai aur har hour theek k judta hai. Baaki hai (n - known) ko k se divide karke upar round karna, yaani (n - known + k - 1) // k. Loop ke andar n bhi check karo, kyunki wo pehle aa sakta hai.

## Code likho

Input padho, `hoursToTell` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-fan-news-hourly-limit-run]]

Time complexity O(t log k) hai aur extra space O(1) hai.

Aam galti: upar round kiye bina divide karna. Ya n aa jaane ke baad bhi double karte rehna.

**Process ko doubling phase aur steady phase me baanto, aur har ek ko apne formula se hal karo.**
