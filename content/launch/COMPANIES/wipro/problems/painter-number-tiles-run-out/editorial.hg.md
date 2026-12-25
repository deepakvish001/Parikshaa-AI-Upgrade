## Samasya

**Wo aakhri ghar batao jiske saare digits tiles ke stock se lag jaate hain.**

```text
Input   Output
8 12    14
```

Ghar 8 aur 9 me har ek par 1 tile lagti hai, to 2 tiles kharch hui. Uske baad har ghar me 2 tiles. Bachi 10 tiles se ghar 10 se 14 tak ho jaate hain.

## Samasya samjho

- `first` wahan se hai jahan painter shuru karta hai, zaroori nahi ki ghar 1 ho.
- Ek tile ek digit hai.
- Aadhe number wala ghar nahi ginta. Bachi tiles bas bach jaati hain.

> **Note:** Dono values 32 bits se bahut badi hain, aur run me trillions ghar ho sakte hain.

## Hal tak pahuncho

### Example 1: teen digits me jaana

`first = 97` aur 14 tiles lo. Ghar 97, 98 aur 99 me 6 tiles lagti hain, aur 8 bachti hain. Ab har ghar me 3 lagti hain, to 2 aur ghar aate hain: 100 aur 101. 2 tiles bekaar bachti hain. Jawab 101 hai.

**Kyun ye example?** Run ke beech me ghar ka kharcha badalta hai, aur ant me kuch tiles bachti hain.

### Brute force

Har ghar par jao, uske digits gino aur tiles do. `10^15` tiles par ye tens of trillions ghar hain, bahut slow.

### Optimal

Barabar digits `d` wale ghar ek range banate hain jo `10^d - 1` par khatam hoti hai. Us range me kitne ghar poore honge: wahan bache ghar aur `tiles // d` me se chhota. Unka kharcha ek multiplication me do. Range poori ho gayi to `d + 1` par jao, warna ruk jao. Kul karib 15 ranges hi hain.

## Code likho

Input padho, `lastPainted` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:painter-number-tiles-run-out-run]]

Time complexity O(number of digits), about 15 steps hai aur extra space O(1) hai.

Aam galti: kuch poora na hone par `first - 1` dena. Statement tab `0` maangta hai.

**Jab padosi ek jitna kharcha karte hain, to poore group ka hisaab ek saath karo.**
