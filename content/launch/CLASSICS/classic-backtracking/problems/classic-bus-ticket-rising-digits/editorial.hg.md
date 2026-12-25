## Samasya

**Har limit ke liye usse bada nahi wala sabse bada number nikalo jiske digits left se right girte nahi.**

```text
Input   Output
3       1299
1320    1234
1234    19
21
```

1320 me 3, 2 ki jodi girti hai, to 3 se 2 aur baaki 9, yaani 1299. 21 me 2 se 1 hota hai aur jawab 19 hai.

## Samasya samjho

- Barabar padosi allowed hain, sirf bade ke baad chhota digit giraavat hai.
- Limit khud bhi jawab ho sakti hai.
- Leading zero gayab ho jaata hai, isliye 10 ka jawab 9 hai.

> **Note:** 10000 limits ho sakti hain, har ek 19 digits tak, to har ek ko seedha solve karna padta hai.

## Hal tak pahuncho

### Example 1: left ki taraf badhti giraavat

4430 ke liye: aakhri jodi 3, 0 girti hai, to 3 se 2 aur uske baad 9 aayenge. Phir 4, 2 girta hai, to wo 4 se 3. Phir 4, 3 girta hai, to pehla 4 bhi 3. Jawab 3999 hai.

**Kyun ye example?** Ek digit ghatane se usse pehle wala digit toot sakta hai.

### Brute force

n se ghatate jao aur har number check karo. 10^18 ke paas ye kisi bhi computer se zyada steps maang sakta hai.

### Optimal

Right se left chalo. `digit[i-1] > digit[i]` ho to `digit[i-1]` 1 kam karo aur jagah `i` yaad rakho. End me aakhri yaad ki gayi jagah se, jo sabse left hai, saari jagah 9 likho. Leading zero hatao.

## Code likho

Input padho, `risingTicket` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-bus-ticket-rising-digi-run]]

Time complexity O(L) per limit, L digits hai aur extra space O(L) hai.

Aam galti: left se mili sirf pehli giraavat theek karna, ya leading zero bhool jaana.

**Ek digit ghatao, uske baad sab 9 ho sakta hai.**
