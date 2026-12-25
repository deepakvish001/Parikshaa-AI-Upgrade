## Samasya

**Khaali gharon ko aise rango ki theek `t` block banein, sabse kam kharche me.**

```text
Input     Output
4 2 2     6
0 0 2 0
3 5
4 1
9 9
6 2
```

Rang 1, 2, 2, 2 se blocks {1} aur {2, 2, 2} bante hain. Sirf khaali gharon ka paisa lagta hai: 3 + 1 + 2 = 6.

## Samasya samjho

- Block wahan khatam hota hai jahan agla ghar doosre rang ka ho.
- Range hue ghar badal nahi sakte aur unka koi kharcha nahi.
- Theek `t` chahiye, to kam aur zyada dono galat hain.

> **Note:** Ghar `i` ka kharcha sirf uske rang par hai, par block ginti padosi par nirbhar hai.

## Hal tak pahuncho

### Example 1: abhi sasta rang, baad me bachat

2 khaali ghar, 3 rang aur `t = 1` lo. Ghar 1 ke kharche 1, 2 aur 9 hain. Ghar 2 ke 9, 2 aur 9. Ghar 1 ke liye rang 1 sabse sasta hai, par tab ek block 10 ka padta hai. Dono par rang 2 sirf 4 ka hai.

**Kyun ye example?** Isse dikhta hai ki sirf sabse sasta aakhri rang rakhne se sahi jawab kho jata hai.

### Brute force

Har khaali ghar par har rang aazmao. 20 rang aur 100 ghar par 20^100 galiyan banti hain.

### Optimal

`best[g][c]` wo sabse kam kharcha hai jab `g` block hain aur aakhri ghar ka rang `c` hai. Agle ghar ke liye ya to rang `c` aur `g` hi rakho, ya `g - 1` block wale kisi doosre rang se aao. Doosre tareeke ke liye row `g - 1` ki sabse chhoti aur doosri sabse chhoti value kaafi hai. Range ghar me sirf apna rang chalta hai, kharcha 0. Kaam O(n · t · m) hai, lagbhag 200000 steps.

## Code likho

Input padho, `minCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-diwali-lane-colour-blo-run]]

Time complexity O(n · t · m) hai aur extra space O(t · m) hai.

Aam galti: theek `t` ki jagah `t` tak ki saari block gintiyon ka minimum lena.

**Jab shart groups ginti ho, to state me group ginti aur aakhri pasand rakho.**
