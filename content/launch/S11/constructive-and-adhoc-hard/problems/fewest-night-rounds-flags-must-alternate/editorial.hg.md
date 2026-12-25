## Samasya

**Har footbridge theek ek baar, sabse kam walks me cover karo jinme har step par rang badalta ho.**

```text
Input   Output
4 4     1
1 2 R   1 4 1 2 3 4
2 3 W
3 4 R
4 2 W
```

Har lighthouse jahan ho sake laal footbridge ko safed se jodta hai. Lighthouse 1 aur 2 par sirf ek ek footbridge akeli bachti hai, aur wahi ek walk ke do sire hain.

## Samasya samjho

- Har footbridge kul milakar ek baar use hoti hai.
- Rang ka niyam sirf chakkar ke padosi footbridges ke beech hai.
- Chakkar uske shuru wale lighthouse ke saath print hota hai, to direction saaf hai.

> **Note:** Jis lighthouse par safed se zyada laal footbridges hain, wahan kam se kam utne chakkar ke sire honge.

## Hal tak pahuncho

### Example 1: ek walk aur ek loop

1–2 laal, 2–3 safed, aur 2 aur 4 ke beech ek laal aur ek safed footbridge lo. Lighthouse 2 par footbridge 1, footbridge 2 se bandh sakti hai, aur 4 wali do footbridges band loop banati hain. 2 par partners badlo: footbridge 1 safed wali se 4 jaaye, aur 4 se laal wali lautkar footbridge 2 par jaaye. Ab ek walk chaaron le leti hai.

**Kyun ye example?** Loop bina koi naya sira jode andar aa jaata hai.

### Brute force

Paar karne ke saare order dhoondho, zarurat par naya chakkar shuru karo, aur used sets yaad rakho. Sets ki ginti `2^m` hai.

### Optimal

Har lighthouse par laal aur safed ki ginti ka fark chakkar ke siron ki majboori hai. To jitne laal safed ke jode ban sakein banao. Partners follow karne par footbridges walks aur band loops me bat jaati hain, aur walks pehle hi sabse kam sire use karti hain. Fizool sirf loops hain. Do alag groups ek lighthouse par milein aur ek loop ho, to unke do jodon ke safed partners badal do: ek group ban jaata hai, sire wahi rehte hain. Har lighthouse ke har jode ke liye ye karo, groups union-find se. Loop tabhi bachta hai jab uska poora connected hissa balanced ho aur usme koi walk na ho, aur tab ek chakkar lagna hi hai.

## Code likho

Input padho, `nightRounds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fewest-night-rounds-flags-must-run]]

Time complexity O((n + m) α) hai aur extra space O(n + m) hai.

Aam galti: greedy chalna aur loops ko kabhi wapas na jodna.

**Pehle majboor sire tay karo, phir har loop ko kisi chhoone wale se chipka do.**
