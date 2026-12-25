## Samasya

**Har entry ke liye wo pehli aur aakhri exit reading batao jo kisi valid jod me use mil sakti hai.**

```text
Input   Output
3 2 6   1 2
1 2 3   1 2
4 5 9   3 3
```

Kram wale jod me stays 3, 3 aur 6 hain, sab 2 se 6 ke andar. Entry 1 aur 2 adla badli kar sakti hain. Entry 3 baayein nahi ja sakti.

## Samasya samjho

- Har exit theek ek bag use karta hai.
- Ek zabardasti wala jod badal deta hai ki baaki kya le sakte hain.
- `-1` ek hi baar print hota hai, har entry ke liye nahi.

> **Note:** Sab windows ki length barabar hai, isliye jo pehle andar gaya uski window bhi pehle aati hai.

## Hal tak pahuncho

### Example 1: ek chain jo toot jaati hai

a = 2, b = 4, entries 1, 2, 6 aur exits 4, 5, 8 lo. Entry 1 index 2 le sakti hai, kyunki exit 4 ke saath entry 2 abhi bhi 2 seconds rukti hai. Index 3 nahi le sakti, kyunki exit 8 uske 7 seconds baad hai.

**Kyun ye example?** Isme dono hadein dikhti hain: khiske hue bag ka apna stay, aur un bags ke stays jinhe wo dhakelta hai.

### Brute force

Saare jod aazmana n factorial jaisa badhta hai. 60000 bags ke liye har entry aur exit ka joda test karna bhi arabon checks hai.

### Optimal

Windows kram me hain, isliye kuch bhi chale to kram wala jod chalta hai. Entry i ko baad wala exit j do aur baaki kram se jodo: entries i+1 se j tak har ek ek exit pehle wala leti hai. Har ek ko wo exit apne a seconds baad ya aur der se chahiye. To peeche se chalkar likho ki ye chain kahan tak jaati hai. Pehle wale exits ke liye b ki had ke saath ulta pass karo. Phir dono siron ko entry i ki apni window se binary search karke kaato.

## Code likho

Input padho, `possibleReadings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:xray-tunnel-which-reading-is-m-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: apni window ke andar ka har exit maan lena, bina ye dekhe ki jin bags ki jagah chhinti hai unka kya hoga.

**Jab windows barabar length ki hon, to ek jod zabardasti karne se bas ek block ek jagah khisakta hai.**
