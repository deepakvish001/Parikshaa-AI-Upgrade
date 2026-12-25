## Samasya

**Alag teams ke players ke beech ke handshakes, aur umpires aur players ke beech ke handshakes gino.**

```text
Input     Output
4 1       85
2 3 4 5
```

Teams me 2, 3, 4 aur 5 players hain. Har team pehle wali teams se haath milaati hai: 0 + 6 + 20 + 45 = 71. Umpire saare 14 players se milta hai, to total 85 hai.

## Samasya samjho

- Handshake ek unordered pair hai, isliye ek hi baar ginte hain.
- Teammates ka pair nahi banta, aur do umpires ka bhi nahi.
- Ek team ho aur umpire na ho to jawab `0` hai.

> **Note:** Agar team wala niyam na hota, to n log `n * (n - 1) / 2` handshakes karte. Team ka niyam har team ke andar ke pairs hata deta hai.

## Hal tak pahuncho

### Example 1: teen chhoti teams

3, 1 aur 2 players ki teams lo, koi umpire nahi. Pehli team ko koi nahi milta, to 0. Doosri 1 guna 3 yaani 3 jodti hai. Teesri 2 guna 4 yaani 8 jodti hai. Total 11 hai.

**Kyun ye example?** Teeno size alag hain, to dikhta hai ki pehle aaye players ki ginti kaise badhti hai aur agle step me kaam aati hai.

### Brute force

Teams ka har pair lo aur unke sizes ka product jodo. 100000 teams me karib 5 billion pairs hain, bahut slow.

### Optimal

Product rule: a size aur b size ki teams ke beech `a * b` handshakes hote hain. Har handshake tab gino jab uski **baad wali** team aati hai. To `s` size ki nayi team `s * seen` jodti hai, jahan `seen` pehle aaye players hain. Teams ke har pair me theek ek baad wali team hai, to kuch chhootta nahi aur do baar nahi ginta. Ant me umpires ke liye `u * seen` jodo.

## Code likho

Input padho, `handshakes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-handshakes-across-cricke-run]]

Time complexity O(k) hai aur extra space O(1) hai.

Aam galti: saare players par `n * (n - 1) / 2` lagana, ya total ko 32-bit number me rakhna.

**Har pair ko ek baar gino, jab uska doosra member aaye.**
