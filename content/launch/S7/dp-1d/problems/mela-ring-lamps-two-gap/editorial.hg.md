## Samasya

**Stalls ki ring par deepak lagao, beech me kam se kam 2 khali stalls, aur total joy sabse badi ho.**

```text
Input           Output
7               15
6 2 3 8 1 2 7
```

Stall 3 aur 6 ke beech ek taraf 2 aur doosri taraf 3 khali stalls hain, isliye dono jal sakti hain aur 15 milta hai. Stall 0 aur 6 joint par padosi hain.

## Samasya samjho

- `joy[i]` stall `i` ki value hai.
- Doori ring ke dono taraf se check hoti hai.
- Ek deepak hamesha theek hai.

> **Note:** 6 se kam stalls ho to sirf ek deepak lagta hai.

## Hal tak pahuncho

### Example 1: pehle line, phir ring

Seedhi line 5, 1, 1, 6 par best values 5, 5, 5 aur max(5, 6 + 5) = 11 hain. In 4 stalls ki ring me stall 0 aur 3 padosi hain, to sirf 6 mumkin hai.

**Kyun ye example?** Wahi numbers line aur ring par alag jawab dete hain. Dhyan joint par hi chahiye.

### Brute force

Stalls ka har set try karo aur ring par saare jode check karo. 100000 stalls par 2^100000 sets hote hain.

### Optimal

Seedhi line par stall `i` ya to chhodi jaati hai, tab best `i - 1` tak ka, ya jalti hai, tab `joy[i]` aur `i - 3` tak ka best. Ring me stalls 0 aur 1 dekho; wo padosi hain, to zyada se zyada ek jalti hai. Pehla case: dono nahi jalti, to stalls 2 se n-1 ek line hain, aur joint ke paar inka koi joda niyam nahi todta. Doosra: stall 0 jalti hai, jo 1, 2, n-2 aur n-1 ko rokti hai, bachi 3 se n-3. Teesra: stall 1 jalti hai, bachi 4 se n-2. Teeno me best lo.

## Code likho

Input padho, `mostJoy` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mela-ring-lamps-two-gap-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: ise seedhi line samajhkar solve karna, ya sirf stall 0 wala case test karna.

**Ring kholne ke liye joint ki kuch stalls ka faisla karo, baaki sab line hai.**
