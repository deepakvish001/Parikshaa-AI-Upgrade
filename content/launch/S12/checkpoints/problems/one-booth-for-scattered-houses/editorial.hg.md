## Samasya

**Sabse chhota possible lamba raasta nikaalo aur use dene wale chaurahe gino.**

```text
Input   Output
4       3 2
0 0
4 2
1 3
2 2
```

Ghar (0, 0) aur (4, 2) ke beech 6 metre hain, to D 3 se kam nahi ho sakta. Theek do chaurahe 3 dete hain.

## Samasya samjho

- Raasta `|a - c| + |b - d|` hai, seedhi line nahi.
- Booth integer chaurahe par hi ho sakta hai.
- Bade coordinates me jawab aur ranges ko 64 bits chahiye.

> **Note:** Map ghumane se tirchhe squares seedhe ho jaate hain.

## Hal tak pahuncho

### Example 1: jahan D badhta hai

Ghar `(0, 0)` aur `(1, 1)` lo. Yahan `u` 0 aur 2 hai, `v` 0 aur 0. `D = 1` par `u = 1` chahiye aur `v` -1 se 1 tak. Same parity wali jodiyan (1, -1) aur (1, 1) hain: chaurahe (0, 1) aur (1, 0).

**Kyun ye example?** Isse dikhta hai ki rectangle ki har jodi asli chauraha nahi hoti.

### Brute force

Gharon ke paas ka har chauraha try karo aur sabse lamba raasta naapo. Billion tak ke coordinates me ye bahut zyada kaam hai.

### Optimal

`u = x + y` aur `v = x - y` lo. Tab `|dx| + |dy|`, `|du|` aur `|dv|` me se bade ke barabar hai. To har ghar `D` ke andar tab hai jab `u` `[max u - D, min u + D]` me ho aur `v` waisi hi range me. Badi range ke aadhe (upar round karke) se shuru karo. Chaurahe ke liye `u` aur `v` ki parity same chahiye, to even ko even se aur odd ko odd se gino. Ginti zero ho to `D` me 1 jodo; ek baar kaafi hai.

## Code likho

Input padho, `boothSpots` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-booth-for-scattered-houses-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: saari jodiyan, ya unki aadhi, ginna. Range patli ho to asli hissa poora ya zero bhi ho sakta hai.

**Sadak wali doori me map 45 degree ghumao aur phir parity dekho.**
