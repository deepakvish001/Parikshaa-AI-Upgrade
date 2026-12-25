## Samasya

**Har position k ke liye wo k-th number batao jiske padosi digits ka antar kam se kam d ho.**

```text
Input   Output
3 1     38
24
```

Pehle nau ek-digit tickets aate hain. Unke baad 1, 2 aur 3 se shuru hone wale blocks me 6, 5 aur 5 tickets hain. Position 24 digit 3 ke block me padti hai, uska chautha ticket, 38.

## Samasya samjho

- Niyam sirf do padosi digits dekhta hai, to aage ka hisaab sirf aakhri digit par tikta hai.
- Leading zero allowed nahi, to pehla digit 1 se 9 hota hai.
- Jawab string hai kyunki wo bahut lamba ho sakta hai.

> **Note:** d = 8 par tickets bahut kam hote hain. Bade k ka jawab tab karib 90 digits ka hota hai, jo 64-bit number me nahi aata.

## Hal tak pahuncho

### Example 1: antar 3, position 24

d = 5 aur k = 11 lo. Positions 1 se 9 single digits hain, to humein do-digit ticket number 2 chahiye. Pehla digit 1 ho to 16, 17, 18, 19 aate hain, yaani 4 tickets. 2, 4 se zyada nahi, to pehla digit 1 hai. Is block ka doosra ticket 17 hai.

**Kyun ye example?** Isme dono kadam dikhte hain: lambai nikalna, phir block chunna.

### Brute force

Tickets ek ke baad ek banao jab tak k tak na pahuncho. k jab 10^18 ke paas ho to ye kabhi khatam nahi hota.

### Optimal

`ways[r][c]` ko digit c ke baad r digits jodne ke tareeke maano. Ye `ways[r-1][e]` ka jod hai, un digits e par jinka antar kam se kam d ho. Ginti ko 10^18 par rok do, usse zyada ki zaroorat nahi. Query me har lambai ke tickets ki ginti ghatao jab tak k fit na ho. Phir har jagah digits chhote se bade try karo: block me k se kam tickets hon to ghatao, warna wahi digit fix karo.

## Code likho

Input padho, `kthTickets` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lottery-kth-number-far-neighbo-run]]

Time complexity O(L · 100 + q · L · 10), L is the length of the answer (below 130) hai aur extra space O(L · 10) hai.

Aam galti: ye maan lena ki jawab zyada se zyada 19 digits ka hoga. Sakht antar se tickets door door hote hain, to jawab lamba ho jaata hai.

**k-th cheez dhoondni ho to blocks gino aur poore block chhodo.**
