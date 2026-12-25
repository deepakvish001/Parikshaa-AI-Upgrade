## Samasya

**Opposite doors se shuru karne wale do volunteers me rooms aise baanto ki total walk sabse kam ho.**

```text
Input       Output
4 20        16
17 2 5 18
```

Sorted points 0, 2, 5, 17, 18, 20 hain. Sabse chauda gap 12 hai, 5 aur 17 ke beech, to jawab 2 · (20 - 12) = 16.

## Samasya samjho

- Jo volunteer kisi room tak jaata hai, wo raaste me usse pehle ke saare rooms paar karta hai.
- Isliye har koi apne door ke paas wala ek block cover karta hai, aur use do baar chalta hai.
- Dono blocks ke beech wale hisse par koi nahi chalta.

> **Note:** Cut corridor ke beech me hona zaroori nahi, aur dono ko barabar rooms milna bhi zaroori nahi.

## Hal tak pahuncho

### Example 1: beech se door wala cut

L = 100, rooms 10, 45, 60, 95. Points 0 10 45 60 95 100, gaps 10, 35, 15, 35, 5. 35 wala ek gap chhodo: total 2 · 65 = 130.

**Kyun ye example?** Best cut sabse chaude khaali hisse par hota hai, wo jahan bhi ho.

### Brute force

Har room ko dono me se kisi ek ko dene ke saare tareeke try karo. Ye 2^n tareeke hain, 80000 rooms ke liye namumkin.

### Optimal

Positions sort karo, aage `0` aur peeche `L` lagao. Cut se pehle sab Meera aur baad me sab Kabir, to sirf cut wala gap bachta hai. Sabse chauda gap lo.

## Code likho

Input padho, `fewestSteps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-doors-invitation-cards-cor-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: har room ko paas wale door ko de dena.

**Jab do log line ko dono siron se cover karein, to sabse chauda gap dhoondo.**
