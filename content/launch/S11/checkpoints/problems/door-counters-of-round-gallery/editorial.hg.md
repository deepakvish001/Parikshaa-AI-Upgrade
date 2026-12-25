## Samasya

**Pehle aur aakhri kamre ke wo pairs gino jo counters se mel khaate hain.**

```text
Input     Output
4         2
3 2 2 2
```

Chaaron darwaze use hue. Kamre 1 aur 2 ke total odd hain, to wahi do sire hain, dono order me.

## Samasya samjho

- Counter dono directions ke passes saath ginta hai.
- 0 wala darwaza kabhi use nahi hua.
- Pair ordered hai.

> **Note:** Counters billion tak hain, to walk ko banana hi bahut lamba hai.

## Hal tak pahuncho

### Example 1: aakhri darwaze ke paar walk

5 kamre aur counters 1 0 0 0 1 lo. Darwaze 5 aur 1 use hue, to use hua hissa kamre 5, 1 aur 2 hai. Kamre 5 aur 2 odd hain. Jawab 2 hai.

**Kyun ye example?** Use hue darwaze list ke do siron par hain par ring par judte hain.

### Brute force

Har walk try karo aur counters ghatao. Walks ki ginti exponential badhti hai.

### Optimal

Har pass ko do kamron ke beech ek edge maano. Har edge ek baar use karne wali walk tab hoti hai jab edges jude hon aur zyada se zyada do kamron par odd edges hon. Ring par jude hone ka matlab hai ki use hue darwaze ek block banayein, darwaza n ke paar bhi. Do odd kamre ho to wahi sire hain, dono order me. Koi na ho to walk band hai aur kisi bhi chhue kamre se shuru ho sakti hai: koi darwaza use na hua ho ya saare hue hon to n, warna use hue darwaze plus 1.

## Code likho

Input padho, `countNights` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:door-counters-of-round-gallery-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: connection check bhoolna, ya ring ko line samajhna.

**Parity sire batati hai aur connectivity batati hai ki walk hai ya nahi.**
