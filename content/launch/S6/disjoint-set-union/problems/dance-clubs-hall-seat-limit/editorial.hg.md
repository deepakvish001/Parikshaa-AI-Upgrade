## Samasya

**Har merge request ka jawab same, full ya joined do, aur aakhir me clubs gino.**

```text
Input   Output
5 3 4   joined
1 2     joined
3 2     full
4 1     same
3 1     3
```

Limit 3 hai. Dancers 1 aur 2 judte hain aur phir 3 unme aata hai. 4 ko jodne se 4 members ho jaate, to full. Request 3 1 ek hi club ke andar hai.

## Samasya samjho

- Limit merge ke baad wale club par lagti hai.
- Refuse hui request koi nishaan nahi chhodti.
- Clubs ki ginti n se shuru hoti hai aur har join par ek ghatti hai.

> **Note:** Request refuse hogi ya nahi ye pichhli saari requests par nirbhar hai, to kram me jawab do.

## Hal tak pahuncho

### Example 1: pehle refusal, phir success

Limit 4 maano. 3 aur 2 ke clubs merge nahi ho sakte, kyunki 5, 4 se zyada hai. 3 wala club phir bhi ek akele dancer ko le sakta hai, theek 4 ho jaata hai. Uske baad wo kisi ko nahi leta.

**Kyun ye example?** Refusal club ko freeze nahi karta. Wo kisi chhote club se abhi bhi badh sakta hai.

### Brute force

Har dancer ka label rakho. Har request par list scan karke dono clubs gino, aur join par labels badlo. Har request order n leti hai.

### Optimal

Sizes wala disjoint set union rakho. Request par dono leaders dhoondo. Barabar hon to same. Warna sizes ka jod k se zyada ho to full. Warna chhote ko bade ke neeche lagao, sizes jodo, clubs ki ginti ghatao aur joined likho.

## Code likho

Input padho, `hallRequests` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:dance-clubs-hall-seat-limit-run]]

Time complexity O(n + m · α(n)) hai aur extra space O(n) hai.

Aam galti: ye dekhne se pehle size check karna ki dono dancers pehle se ek club me hain ya nahi.

**Pehle leaders, phir limit, phir join.**
