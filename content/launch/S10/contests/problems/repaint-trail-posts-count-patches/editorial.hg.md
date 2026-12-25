## Samasya

**Posts ki range ko rang table se rango aur range ke patches gino.**

```text
Input       Output
5 4         4
RGGBR       3
2 1 5       2
1 1 4 RRB
2 1 5
2 3 4
```

RGGBR me 4 patches hain. Posts 1..4 par green ko red karne se RRRBR banta hai, 3 patches, aur posts 3..4 RB hain, 2 patches.

## Samasya samjho

- Table purane rangon par lagti hai, saare posts par ek saath.
- Table do rangon ko ek rang bana sakti hai, to patches jud sakte hain.
- Sawaal sirf apni range ke andar ke posts dekhta hai.

> **Note:** Patches ki ginti alag rang wale padosi jodon se ek zyada hoti hai.

## Hal tak pahuncho

### Example 1: chhoti row par do paint

RGB se shuru karo. Table RRG se RRG banta hai. Phir table GGB se GGG banta hai: red green ho gaya aur green green hi raha. Ek patch bacha.

**Kyun ye example?** Isse dikhta hai ki baad wali table pehle wali ke result par chalti hai.

### Brute force

List rakho, post post karke rango aur har sawaal par dobara gino. Ye 1.6 billion steps tak jaata hai.

### Optimal

Segment tree me har node pehla rang, aakhri rang aur nau counts rakhta hai: uske andar kitne padosi jode (x, y) hain. Do halves counts jodkar aur ek joda aur jodkar milte hain, jo left half ke aakhri post aur right half ke pehle post se banta hai. Rang table f, (x, y) ki ginti ko (f(x), f(y)) par le jaati hai aur sire ke rang badalti hai, to poora block ek baar me rang jaata hai. Lazy tag ek table rakhta hai; nayi table rakhi hui table ke baad lagti hai. Sawaal blocks ko left se right ikattha karta hai. Python me har rang ko har post ke ek bit wala bada integer bhi rakh sakte hain.

## Code likho

Input padho, `paintPatches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:repaint-trail-posts-count-patc-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: sirf patches ki ginti rakhna, jise do rang ek hone par update nahi kar sakte.

**Node me itna rakho ki aage ki koi bhi table us par lagayi ja sake.**
