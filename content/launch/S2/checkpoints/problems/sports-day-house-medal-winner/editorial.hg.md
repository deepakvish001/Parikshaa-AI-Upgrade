## Samasya

**Wo house dhoondo jo gold, phir silver, phir bronze, phir input order se sabse aage hai.**

```text
Input          Output
5              green
red 2 9 9
blue 3 1 4
green 3 2 0
yellow 3 2 0
white 1 8 8
```

Red ke paas sirf 2 gold hain. Blue, green aur yellow ke 3 hain. Green aur yellow ke 2 silver hain, blue ka 1, aur wo poori tarah barabar hain, to pehle wala green jeetta hai.

## Samasya samjho

- Har house ek record hai jisme naam aur teen counts hain.
- Agli field tabhi dekhte hain jab pehli saari barabar hon.
- Poori barabari me list me pehle wala house jeetta hai.

> **Note:** Medals ke total ka koi role nahi hai.

## Hal tak pahuncho

### Example 1: teen houses

ant 1 0 0, bee 1 2 0 aur cat 0 9 9 lo. Ant pehla best hai. Bee ka gold barabar aur silver zyada hai, to wo ant ki jagah leta hai. Cat ka gold kam hai, to bee hi jeetta hai.

**Kyun ye example?** Cat ke paas sabse zyada medals hain phir bhi haarta hai, aur baaki do ke beech silver faisla karta hai.

### Brute force

Har house ko baaki sab se milaao aur dekho ki koi use haraata nahi. 1000 houses par ye das lakh comparisons hain, zaroorat se zyada kaam.

### Optimal

`better(a, b)` likho: gold alag ho to batao kiska zyada hai; nahi to silver ke liye wahi; nahi to bronze milaao. Best house ka index rakho aur tabhi badlo jab naya behtar ho.

## Code likho

Input padho, `winningHouse` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sports-day-house-medal-winner-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: aakhri comparison me `>=` likhna, jisse poori barabari me baad wala house jeet jaata hai.

**Records field-wise milaao, aur tabhi badlo jab strictly behtar ho.**
