## Samasya

**Kisi bhi direction me sabse patli patti dhoondho jo kam se kam `W` coins wale chests dhake, aur uski width ka square do.**

```text
Input   Output
4 11    2 5
6 1 4
3 2 3
5 6 3
5 2 5
```

(3, 2) aur (6, 1) wali line aur chest (5, 2) ke beech ki patti 12 coins dhakti hai. Isse patli koi patti 11 coins nahi dhakti, to square 2/5 hai.

## Samasya samjho

- Patti ke kinare par wala chest bhi gina jaata hai.
- Dhake hue chests me `W` se zyada coins ho sakte hain.
- Jawab ek square hai, isliye whole numbers kaafi hain: cross product ka square, length ke square se bhaag.

> **Note:** Fraction lowest terms me print karo, aur jab ek line kaafi ho to `0 1`.

## Hal tak pahuncho

### Example 1: ek triangle jo poora dhakna hai

Chests (0, 0), (2, 0) aur (0, 2) lo, har ek me ek coin, aur W = 3. (0, 0) se (2, 0) wali side ke saath teesra chest 2 door hai, to square 4 hai. Lambi side ke saath teesre chest ka cross product 4 hai aur length ka square 8, to square 16/8 = 2 hai. Jawab `2 1` hai.

**Kyun ye example?** Isse dikhta hai ki pair ki direction hi width tay karti hai.

### Brute force

Har pair direction ke liye saare chests sort karo. Ye 800 chests ke 319600 sorts hain, bahut slow.

### Optimal

Chests ke ek fixed set ke around patti ghumao. Jab tak har kinara ek hi chest ko chhoota hai, width sine curve ka ek hissa hai aur ek taraf ghatti jaati hai. Isliye best patti ke ek kinare par do chests hote hain. Saari pair directions sort karo. Chests ko patti ke across wale kram me rakho. Jab kisi pair ki direction aati hai, uske dono chests padosi hote hain aur swap karte hain, to ek prefix sum badalta hai. Pair ki line se ek patti upar aur ek neeche shuru karo. Prefix sums par binary search doosra kinara dhoondhta hai.

## Code likho

Input padho, `narrowestStrip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:linen-strip-over-the-map-run]]

Time complexity O(n^2 log n) hai aur extra space O(n^2) hai.

Aam galti: do me se sirf ek side try karna, ya widths ko decimals me compare karna.

**Do pair directions ke beech kram nahi badalta, isliye sirf n(n-1)/2 pal maayne rakhte hain.**
