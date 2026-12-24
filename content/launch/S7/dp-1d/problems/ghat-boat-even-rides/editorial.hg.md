## Samasya

**1 se k ghat ki rides se, even ginti me, sabse kam fee dekar ghat n tak pahuncho.**

```text
Input     Output
4 3       6
5 2 9 4
```

Ghat 2 aur 4 par rukne se do rides me 2 + 4 = 6 lagte hain. Ek ride zyada se zyada 3 ghat jaati hai, to ghat 4 tak nahi pahunchti.

## Samasya samjho

- `fee[i]` tab lagti hai jab ride ghat `i` par khatam hoti hai.
- Rides ki ginti even honi chahiye, ghaton ki nahi.
- Namumkin ho to `-1` print karo.

> **Note:** Sabse sasta raasta odd rides wala ho sakta hai, isliye use ant me theek nahi kar sakte.

## Hal tak pahuncho

### Example 1: ek sasti single ride jo allowed nahi

k = 3 aur fees 6, 4, 1 lo. Ghat 3 tak ek ride 1 ki hai par odd hai. Do rides pehle ghat 1 ya 2 par ruk sakti hain: 6 + 1 = 7 ya 4 + 1 = 5. Jawab 5.

**Kyun ye example?** Sabse sasta raasta ek ride ka hai, to parity niyam jawab badal deta hai.

### Brute force

Har ghat se har ride length try karo aur ant me ginti check karo. Raaste karib k^n hote hain, bahut zyada.

### Optimal

Niyam sirf parity par hai, to use state me jodo. Ride parity palat-ti hai: `even[i]`, `fee[i]` plus pichhle `k` ghaton ka sabse chhota `odd[j]` hai, aur `odd[i]` me `even[j]` lagta hai. Sirf ghat 0 even se shuru hota hai, cost 0. Jawab `even[n]`, ya namumkin ho to `-1`.

## Code likho

Input padho, `cheapestBoat` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ghat-boat-even-rides-run]]

Time complexity O(n · k) hai aur extra space O(n) hai.

Aam galti: pehle sabse sasta raasta nikaalna aur phir parity theek karna.

**Steps ki ginti wala niyam state ka hissa ban jaata hai.**
