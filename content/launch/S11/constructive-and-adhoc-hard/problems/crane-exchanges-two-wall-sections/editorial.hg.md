## Samasya

**Do hisse badal badal kar panels ko sabse kam adla-badli me sort karo.**

```text
Input         Output
1             2
6             1 2 3 5
3 4 1 2 6 5   3 3 4 6
```

Panel 1 place 3 par hai, aur usse pehle sabse bada panel 4 hai, jiska saathi 5 aakhir me hai. `3 4` ko `1 2 6` se badalne par dono jod theek hote hain; ek aur adla-badli kaam khatam karti hai.

## Samasya samjho

- Dono hisse aazadi se chunte hain par overlap nahi karne chahiye.
- Hisse ke andar ka kram kabhi nahi badalta.
- Move ki lambai free hai, sirf moves ki ginti matter karti hai.

> **Note:** Do akele panels badalna bhi move hai, par aksar kamzor.

## Hal tak pahuncho

### Example 1: ek move do jagah ek saath theek karti hai

`2 4 1 3` lo. Sabse chhota galat panel 1 hai. Usse pehle 2 aur 4 hain, bada 4 hai, aur 5 hai hi nahi, to doosra hissa aakhir tak jata hai. `2 4` ko `1 3` se badlo: `1 3 2 4`. Ab x 2 hai, y 3 hai, aur y+1 4 hai. `3` ko `2` se badlo: 2 moves me sorted.

**Kyun ye example?** Pehli move chhoti lagti hai par doosri ka raasta banati hai.

### Brute force

Saari adla-badli par saare orders breadth first dhoondo. Ye karib 8 panels tak hi chalta hai.

### Optimal

Jod tab sahi hai jab panel `v+1`, `v` ke baad ho; deewar ke pehle 0 aur baad me `n+1` bhi socho. `x` sabse chhota galat panel lo aur `y` poore ho chuke hisse aur `x` ke beech ka sabse bada panel. Tab `y+1` `x` ke baad khada hai. `y` par khatam hone wale hisse ko `x` se `y+1` ke theek pehle tak ke hisse se badalne par jod `x−1, x` aur `y, y+1` ek saath bante hain. Chahiye aur asli padosiyon se bane cycles par ginti dikhati hai ki koi move isse behtar nahi kar sakti, to yahi dohrana optimal hai.

## Code likho

Input padho, `swapSections` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:crane-exchanges-two-wall-secti-run]]

Time complexity O(n²) hai aur extra space O(n) hai.

Aam galti: sirf x ko aage laana aur doosre jod ko bhoolna.

**Achhi chuni hui ek adla-badli do jod ek saath theek karti hai.**
