## Samasya

**Sabse sasti road drives jodo taaki saare tracks bhatta s se ek band chakkar me aa jaayein.**

```text
Input        Output
5 3 1        13
0 2 5 9 14
1 3
4 5
5 4
```

Sirf bhatte 1 aur 3 par tracks ki ginti odd hai, to unke beech ke gaps ek baar chalte hain. Bhatte 4 aur 5 alag tukda hain, jahan ek gap do baar chalakar pahunchte hain.

## Samasya samjho

- Har track ek baar chalta hai, aur road ke hisse kitni bhi baar chal sakte hain.
- Bina track wala bhatta tabhi matter karta hai jab wo `s` ho.
- Bhatte se usi bhatte ka track uski ginti me 2 jodta hai.

> **Note:** Band chakkar tab hota hai jab har bhatte par tracks aur road drives ki ginti even ho, aur saare istemal hisse jude hon.

## Hal tak pahuncho

### Example 1: do chhote door wale chakkar

Bhatte 0, 1, 8 aur 9 par hain, start bhatta 1 hai, aur do tracks 1-2 aur do tracks 3-4 hain. Saari ginti even hai, to koi gap majboori nahi. Dono tukde 1 se 8 wale gap se judte hain, do baar: 14.

**Kyun ye example?** Isse dikhta hai ki sirf even ginti kaafi nahi, tukde jude bhi hone chahiye.

### Brute force

Har gap ko 0, 1 ya 2 baar chalakar dekho. 30000 bhatton me 3 ki power 29999 chunav hain.

### Optimal

Do padosiyon ke beech road kaato. Cut ke paar har safar wapas bhi aata hai, to wahan road drives ki parity left ke odd bhatton ki parity jaisi hai. Odd gap ek baar chalta hai aur apne siron ko jodta hai. Even gap 0 ya 2 baar chalta hai. Jinhe visit nahi karna un bhatton ko hatao, bacho ke beech ke gaps lo, aur Kruskal se tukde jodo.

## Code likho

Input padho, `extraRoad` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:field-tracks-cart-extra-road-run]]

Time complexity O((n + m) log n) hai aur extra space O(n + m) hai.

Aam galti: road ke har bhatte ko jodna, ya start ko jodna bhool jaana.

**Pehle wo do jo parity majboor karti hai, phir jo connection baaki ho wo khareedo.**
