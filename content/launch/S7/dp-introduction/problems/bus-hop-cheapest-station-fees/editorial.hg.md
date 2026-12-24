## Samasya

**Stand 1 se stand n tak jaane ki sabse kam kul fee batao.**

```text
Input         Output
6             15
4 9 2 7 6 3
```

Har stand ke sabse saste totals 4, 13, 6, 13, 12 aur 15 hain, to aakhri stand ka 15 hai.

## Samasya samjho

- Sirf un stands ka paisa lagta hai jahan Arjun utarta hai.
- Stand 1 aur stand n ka paisa hamesha lagta hai.
- Bus 1 ya 2 stand aage jaati hai.

> **Note:** Agla sasta stand hamesha sahi choice nahi hota, isliye table se faisla karo, ek kadam aage dekh kar nahi.

## Hal tak pahuncho

### Example 1: chaar stand

Fees 3, 8, 1, 2 lo. Stand 1 ki cost 3 hai. Stand 2 ki 11. Stand 3 = 1 + min(11, 3) = 4. Stand 4 = 2 + min(4, 11) = 6.

**Kyun ye example?** Stand 2 chhoot jaata hai, aur table ye khud dhoondh leti hai.

### Brute force

Normal aur express buses ka har mel try karo. Safaron ki ginti lagbhag Fibonacci numbers jitni tez badhti hai, to 100000 stands ke liye koi umeed nahi.

### Optimal

Stand i par aakhri bus stand i - 1 ya i - 2 se aayi. Usse pehle jo bhi hua, tumhe us stand tak sabse sasta raasta chahiye. Isliye `cost[i] = fee[i] + min(cost[i-1], cost[i-2])`. Pehle do stands haath se bharo aur left se right chalo. Har stand ek hi baar nikalta hai.

## Code likho

Input padho, `cheapestRide` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bus-hop-cheapest-station-fees-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: aakhri do cells me se chhota lautana. Safar stand n par khatam hona chahiye, to sirf uska cell chalega.

**Kisi jagah ka best raasta usse theek pehle wali jagahon ke best raaston se banta hai.**
