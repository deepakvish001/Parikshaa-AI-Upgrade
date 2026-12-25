## Samasya

**Red, green aur blue bead wala chhota triangle dhoondho, aur `3n + 10` se zyada beads mat dekho.**

```text
Input   Output
5       3 2 1
RRGRG
RGGRG
RRGGB
BRBGG
BBBBB
```

Jis square ka upar left bead `(3, 2)` hai, uske triangle `1` ke beads `(3, 2)` red, `(3, 3)` green aur `(4, 3)` blue hain.

## Samasya samjho

- Jawab chhote square ko uske upar left bead se batata hai, phir triangle `1` ya `2`.
- Kinare ke rules me koi sawaal nahi lagta: wo pehle se pata hain.
- Teen rang wala koi bhi triangle sahi hai.

> **Note:** Dekhe hue beads yaad rakho. Wahi bead phir poochna phir se gina jaata hai.

## Hal tak pahuncho

### Example 1: doors ginna

Red, red, green wale triangle me do red-green dhaage hain. Red, green, blue wale me ek. Red, blue, blue wale me koi nahi. Sirf teen rang wala odd hai.

**Kyun ye example?** Ye chhoti si table hi poori wajah hai ki tareeka chalta hai.

### Brute force

Poora board dekho aur red, green, blue beads ki har tikdi check karo. 600 rows par ye karib 10^15 tikdiyan hain, aur sawaalon ki limit bhi toot jaati hai.

### Optimal

Red-green dhaage ko door kaho. Kisi hisse ke saare triangles ke doors jodo: andar ke doors do baar gine jaate hain, kinare ke ek baar. To jis hisse ke kinare par odd doors hain, usme teen rang wala triangle hai. Poora board aisa hi hissa hai: doors sirf pehli row me hain, aur red se green tak rang odd baar badalta hai. Hisse ko lambi side ke beech se kaato aur kaat dekho. Kaat ke doors dono hisson me gine jaate hain, to theek ek hisse ka kinara odd hai. Kaat ka kharcha `n`, phir do baar `n/2`, do baar `n/4`, aur aage aise hi: karib `3n`.

## Code likho

Input padho, `findTriangle` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bead-board-three-colour-triang-run]]

Time complexity O(n) questions hai aur extra space O(n²) hai.

Aam galti: hamesha columns ke beech kaatna. Tab har kaat me `n` sawaal lagte hain, aur aisi karib 9 kaat hoti hain.

**Kinare par odd ginti ho to uski wajah andar zaroor hoti hai.**
