## Samasya

**Word ko left se right type karte hue Caps Lock kitni baar badalna padta hai, ye gino.**

```text
Input   Output
HiaLL   3
```

`HiaLL` me `H` ke liye on, `i` aur `a` ke liye off, aur `LL` ke liye on chahiye. Off se shuru karke halat 3 baar badalti hai.

## Samasya samjho

- `word` me sirf English letters hain.
- Pehle letter se pehle Caps Lock off hai.
- Ek press se halat agle press tak badli rehti hai.

> **Note:** Key jahan chhodo wahin rehti hai, isliye capitals ke lagatar group ko ek hi press chahiye.

## Hal tak pahuncho

### Example 1: beech me capital group

Word `abCDe` lo. `a` aur `b` ke liye halat pehle se off hai. `C` ke liye ek baar dabao. `D` ke liye kuch nahi. `e` ke liye phir dabao. Jawab 2 hai.

**Kyun ye example?** `CD` me do capital letters hain, lekin shuru karne ka ek press aur khatam karne ka ek press hi lagta hai.

### Brute force

Small ke liye 0 aur capital ke liye 1 likho, aage ek 0 lagao, aur alag padosi gino. Sahi hai, lekin ek doosri list banani padti hai.

### Optimal

`on` rakho jo shuru me 0 hai, aur `presses`. Har letter par dekho ki wo `A` aur `Z` ke beech hai ya nahi; isse pata chalta hai ki use kaunsi halat chahiye. Wo `on` se alag ho to `presses` me 1 jodo aur `on` badal do.

## Code likho

Input padho, `capsPresses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:caps-lock-presses-in-lab-run]]

Time complexity O(length of word) hai aur extra space O(1) besides the input hai.

Aam galti: har capital letter par ek press ginna, ya bhool jaana ki pehla letter off halat se compare hota hai.

**Capital letters nahi, halat ke badlaav gino.**
