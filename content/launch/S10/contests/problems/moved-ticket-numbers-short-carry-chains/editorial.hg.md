## Samasya

**`l` se `r` tak ke wo `x` gino jinme column by column `k` jodne par `c` se zyada padosi columns carry nahi dete.**

```text
Input         Output
100 119 5 0   10
```

`c = 0` ke saath aakhri digit zyada se zyada 4 ho, to 20 me se 10 tickets bachte hain.

## Samasya samjho

- Jawab `f(r) - f(l - 1)` hai, jahan `f(N)`, `0` se `N` tak ginta hai.
- Jis column me carry nahi, wahan carry ki run zero ho jaati hai.
- Columns `N` aur `k` me se lambe wale tak chalte hain.

> **Note:** Jawab `10^18` ke aas paas ho sakta hai, to 64-bit numbers lo.

## Hal tak pahuncho

### Example 1: chalta hua carry

`k = 1`, `c = 1` lo, tickets 98 se 101. 98 se 99 banta hai, koi carry nahi. 99 se 100 banta hai, lagataar do carry, to unsafe. 100 aur 101 me carry nahi. Jawab 3.

**Kyun ye example?** Ek ticket sirf isliye fail hota hai kyunki carry aage badhta rehta hai.

### Brute force

Har ticket me `k` jodo. Range me `10^18` tickets ho sakte hain.

### Optimal

`x` ko aakhri digit se banao, kyunki carry usi taraf chalta hai. State: ab tak ki carry run aur ek bit: kya bane hue digits `N` ke utne hi digits se bade nahi? Run zero se badi matlab andar carry aa raha hai. Har naye digit `d` par column ka jod 10 ya zyada ho to run badhti hai, warna 0; `c` paar ho to state chhod do. Naya bit true hai agar `d`, `N` ke digit se chhota ho, ya barabar ho aur purana bit true ho. Aakhir me true bit wali states jodo.

## Code likho

Input padho, `safeTickets` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:moved-ticket-numbers-short-car-run]]

Time complexity O(19 · c · 10) hai aur extra space O(c) hai.

Aam galti: offset lamba hone par bhi ticket ki lambai par ruk jaana.

**Jab niyam carry ke peeche chale, digits ko right se left chalo.**
