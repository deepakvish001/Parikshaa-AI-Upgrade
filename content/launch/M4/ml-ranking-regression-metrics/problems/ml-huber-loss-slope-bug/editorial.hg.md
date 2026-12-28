## Samasya

**Aisa loss theek karo jo limit par uchhalta hai, aur aisa slope jo bahut kam guess ke liye ulti disha dikhata hai.**

```text
Input             Output
1                 1.031250 0.125000
4 2               2.156250 0.875000
3.0 5.0 2.5 9.0
2.5 6.0 2.5 5.0
1.0 5.0
```

Delta 1 par 4 ka miss 3.5 ka hai. Toota program 4 kehta hai, isliye uska pehla mean 1.15625 hai, 1.03125 nahi. Delta 5 par koi miss limit ke bahar nahi, aur wo line pehle se sahi thi.

## Samasya samjho

- Mean trips par liya jaata hai, har limit ki ek value.
- Miss theek delta ho to dono hisson ko barabar hona chahiye.
- Slope guess ke baare mein hai, isliye bahut kam guess ka slope negative hai.

> **Note:** Kisi bhi slope ka jaldi test: guess ko zara sa hilao aur dekho ki loss sach mein kitna badla.

## Hal tak pahuncho

### Example 1: ek late cab

Delta 2 lo. 2 ke miss par square wala hissa 2 deta hai. Seedhe hisse ko bhi wahi dena chahiye: 2 · (2 - 1) = 2. Toota wala 2 · 2 = 4 deta hai, 2 ka uchhaal. -5 ke miss par loss 2 · (5 - 1) = 8 hai aur slope -2 hai, 2 nahi.

**Kyun ye example?** Ek hi limit mein dono galtiyan dikh jaati hain.

### Brute force

Trip dar trip teen haalat ke saath chalo: bahut kam, paas, bahut zyada. 30,000 trips aur 10 limits par har check mein Python ke 300,000 chakkar lagte hain.

### Optimal

Limits aur misses ki table rehne do. Limit ke bahar delta squared ka aadha ghatao, isse uchhaal band hota hai. Seedhi baanhein daayein delta ki tezi se chadhti hain aur baayein usi tezi se girti hain, isliye delta ko miss ke sign se multiply karo.

## Code likho

Input padho, `gentle_loss` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · c) hai aur extra space O(n · c) hai.

Aam galti: Sirf dikhne wala uchhaal theek karna. Tab loss sahi lagta hai, par bahut kam guess ke liye training phir bhi ulti chalti hai.

**Loss ko uske jodon par parkho, aur slope ko zero ke dono taraf.**
