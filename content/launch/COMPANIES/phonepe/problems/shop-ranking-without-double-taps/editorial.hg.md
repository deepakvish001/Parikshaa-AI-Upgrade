## Samasya

**Double taps hatao, phir shops ko paisa, customers aur number se rank karke pehli k print karo.**

```text
Input       Output
7 2 10      8 80 2
0 1 5 40    5 80 1
6 1 5 40
12 1 5 40
13 2 8 40
20 2 8 40
21 4 8 40
30 3 9 30
```

Second 6 wala payment second 0 wale se 10 second ke andar hai, to hat jaata hai. Second 12 wala second 0 se milaya jaata hai, second 6 se nahi, isliye count hota hai. Shop 8 aur 5 dono 80 tak pahunchti hain, aur shop 8 do customers se jeet jaati hai.

## Samasya samjho

- Double tap ke liye wahi customer, wahi shop aur wahi amount chahiye.
- Sirf counted payments hi baad wale ko rok sakte hain.
- Ek customer har shop me ek hi baar gina jaata hai, chahe kitni baar pay kare.

> **Note:** Log pehle se time order me hai, isliye input order me ek pass har payment ko parakhne ke liye kaafi hai.

## Hal tak pahuncho

### Example 1: taps ki ek chain

`w = 5` lo aur ek customer ek shop ko seconds 0, 5 aur 10 par 10 deta hai. Second 5, second 0 ke theek 5 baad hai, to hat jaata hai. Second 10 aakhri counted payment ke 10 baad hai, to count hota hai. Shop ka total 20 aur customer ek.

**Kyun ye example?** Isse wo do jagah dikhti hain jahan log phisalte hain: window ka kinara, aur kis purane payment se milana hai.

### Brute force

Counted payments ki list rakho aur har naye payment ke liye poori list khojo. 70000 payments par ye karib 2.4 billion checks hain, kisi bhi language me bahut slow.

### Optimal

Har triple ke liye sirf sabse naya counted time kaam ka hai, to use map me rakho. Payment count ho to amount shop ke total me jodo aur customer ko shop ke set me daalo. Aakhir me shops ko bada total, phir zyada customers, phir chhota number se sort karo aur pehli k lo.

## Code likho

Input padho, `shopRanking` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shop-ranking-without-double-ta-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: hataye gaye payment ka time save karna. Tab tez taps ki line window ko hamesha khula rakhti hai.

**Window wale niyam me saaf bolo ki kaunsa purana event window shuru karta hai.**
