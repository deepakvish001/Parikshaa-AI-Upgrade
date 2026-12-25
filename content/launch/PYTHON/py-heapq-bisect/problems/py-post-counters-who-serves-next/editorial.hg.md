## Samasya

**Har customer ko kaunsa counter milta hai aur wo kab khatam karta hai?**

```text
Input   Output
2 4     1 5
0 5     2 3
0 3     2 7
1 4     1 12
10 2
```

Counters 1 aur 2 pehle do customers ko 5 aur 3 par khatam karte hain. Teesra counter 2 le kar 7 par khatam karta hai. Chautha counter 1 leta hai, jo 5 par free hai, par 10 par aata hai, to 12 par khatam.

## Samasya samjho

- Chunav pehle free minute se aur phir counter number se hota hai, chahe kai counters pehle se khali hon.
- Customer aane se pehle shuru nahi kar sakta, aur busy counter use rukwata hai.
- Chunne ke liye hamesha theek `k` entries hoti hain.

> **Note:** chune hue counter ka free minute beeta hua bhi ho sakta hai.

## Hal tak pahuncho

### Example 1: khali counter aur der se aaya customer

Do counters mein `(0, 1)` aur `(0, 9)` do: counter 1 minute 1 par, counter 2 minute 9 par free. Minute 20 ka customer counter 1 le kar 25 par khatam karta hai. Agla, wo bhi 20 ka, counter 2 leta hai, jo 9 par free tha, aur 25 par khatam karta hai.

**Kyun ye example?** doosra chunav time 9 se hua, chahe dono saath khatam hon.

### Brute force

Har counter ka free minute rakho aur har baar minimum dhundho. 50000 counters aur 50000 customers par ye 2500 million comparisons hain.

### Optimal

`(free_minute, number)` ka heap chahiye wala counter `heap[0]` par rakhta hai, aur tuple order tie rule muft mein deta hai. Top padho, `end = max(free, a) + d` nikalo, phir `heapq.heapreplace(heap, (end, number))` call karo. Wo top hata kar naya pair heap mein ek hi baar neeche chal kar rakhta hai, pop aur push se sasta.

## Code likho

Input padho, `serve` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log k) hai aur extra space O(k) hai.

Aam galti: arrival ka wait kiye bina free minute mein `d` jod dena.

**Jab sabse chhota item badal kar wapas aata hai, to use ek hi step mein replace karo.**
