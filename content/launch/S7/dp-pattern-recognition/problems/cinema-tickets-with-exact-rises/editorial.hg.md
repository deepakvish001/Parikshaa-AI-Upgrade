## Samasya

**`a` se `b` tak wo numbers gino jinme theek `k` rise hon.**

```text
Input      Output
10 130 1   57
```

Do digit wale numbers me 36 me doosra digit pehle se bada hai. 100 se 130 tak aur 21 numbers me ek rise hai, to jawab 57 hai.

## Samasya samjho

- Rise sirf do padosi digits ko compare karta hai.
- Range me 10^18 numbers ho sakte hain, to un par chal nahi sakte.
- `k` rise theek utne chahiye, kam se kam nahi.

> **Note:** Number ke pehle digit se pehle kuch nahi hota, isliye wo kabhi rise nahi ho sakta.

## Hal tak pahuncho

### Example 1: 25 tak bina rise wale saare numbers

Ek digit wale 1 se 9 me koi rise nahi. Dus wale numbers me sirf 10 aur 11 chalte hain, kyunki 12 se 19 me rise hai. Bees wale me 20, 21 aur 22 chalte hain. Kul 14.

**Kyun ye example?** Isse dikhta hai ki barabar aur ghatte digits dono theek hain, sirf bada digit gina jaata hai.

### Brute force

a se b tak har number ke rise gino. 10^18 numbers ki range me ye kabhi khatam nahi hoga.

### Optimal

`ways[length][last][need]` ka matlab hai digit `last` ke baad `length` digits jodkar `need` aur rise paane ke tareeke. Ise chhoti length se badi tak bharo. x tak ginne ke liye pehle x se chhoti length ke saare numbers jodo. Phir x ke digits left se fix karo: har jagah har chhota digit try karo aur table ki value jodo. Ant me x khud chalta ho to use bhi jodo. Jawab count(b) minus count(a − 1) hai.

## Code likho

Input padho, `countTickets` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cinema-tickets-with-exact-rise-run]]

Time complexity O(19 · 10 · 19 · 10) hai aur extra space O(19 · 10 · 19) hai.

Aam galti: aage wale zero ko ginti me lena. Number 0 se shuru nahi hota, isliye pehli jagah digit 1 se shuru hoti hai.

**Number bahut bade hon par digits kam, to digit-digit banao aur sirf wahi yaad rakho jo niyam ko chahiye.**
