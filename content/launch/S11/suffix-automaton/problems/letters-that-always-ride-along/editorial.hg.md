## Samasya

**Har segment ke liye gino ki uski har jagah par usse pehle aur baad me kitne notes same hain.**

```text
Input      Output
abcxabcy   1 1
4          0 1
2 2        3 4
1 2        2 0
4 4
7 7
```

`abcxabcy` me letter `b` positions 2 aur 6 par hai. Usse pehle hamesha `a` hai, aur position 1 ke pehle kuch nahi. Uske baad hamesha `c`, aur phir ek jagah `x` aur doosri jagah `y`. To jawab `1 1` hai.

## Samasya samjho

- `L` aur `R` ek doosre par depend nahi karte.
- Gaane ke shuru ko chhoone wali ek jagah left side rok deti hai, aur end ko chhoone wali right side.
- Overlap karne wali jagah bhi ginti hain.

> **Note:** Segment positions se diya jaata hai, par same letters wali har jagah maayne rakhti hai.

## Hal tak pahuncho

### Example 1: ek repeated word, alag endings

`tanatanu` aur segment `a` lo. Wo positions 2 aur 6 par hai. Usse pehle hamesha `t` hai, aur position 1 ke `t` se pehle kuch nahi. Uske baad hamesha `n`, phir ek jagah `a` aur doosri jagah `u`. To jawab `1 1` hai.

**Kyun ye example?** Left side string ke shuru par rukti hai aur right side farq aane par.

### Brute force

Har segment ki saari jagah dhoondo aur dono taraf note-note badhao. 50000 queries me har ek ke liye `n` jagah tak, har jagah `n` notes tak.

### Optimal

Suffix automaton me ek state ki saari strings same positions par khatam hoti hain, aur sabse lambi wali sabse bada left extension hai. Prefix `r` ke state se link tree me binary lifting se upar jump karke segment ka state dhoondo; phir `L = len - (r - l + 1)`. Right me, agar state me position `n` nahi hai aur theek ek transition hai, to har jagah usi letter se aage badhti hai. To `R = 1 + R` agle state ka. Ise lambe states se chhote states ki taraf nikalo.

## Code likho

Input padho, `forcedAround` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:letters-that-always-ride-along-run]]

Time complexity O(26 · n + (n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: us state ka single transition follow karna jo gaane ke end par bhi khatam hota hai. Us jagah ka koi agla note nahi.

**State ko apna poora left context pata hai, aur single transitions right context dete hain.**
