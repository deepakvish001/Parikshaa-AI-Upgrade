## Samasya

**Shelf ke har hisse me wo kitaabein gino jinke dono taraf usi hisse ke andar bookend hai.**

```text
Input       Output
9 3         3
b|bb|b|bb   2
1 9         0
1 5
7 9
```

Shelf b|bb|b|bb me bookends jagah 2, 5 aur 7 par hain. Inke pehle aur aakhri ke beech jagah 3, 4 aur 6 ki kitaabein hain, to pehla jawab 3 hai.

## Samasya samjho

- Har check sirf jagah `l` se `r` dekhta hai.
- Hisse ke bahar ke bookends nahi gine jaate.
- Do se kam bookends wala hissa kuch nahi pakadta.

> **Note:** Ek kitaab ko kaun se bookends pakadte hain, isse fark nahi padta. Hisse ka pehla aur aakhri bookend kaafi hai.

## Hal tak pahuncho

### Example 1: dono sire par kati kitaabein

Shelf bb|bbb|b lo aur jagah 2 se 7 check karo. Andar ke bookends jagah 3 aur 7 par hain. Jagah 4, 5 aur 6 ki kitaabein held hain, jagah 2 wali nahi. Jawab 3 hai.

**Kyun ye example?** Isse dikhta hai ki hisse ke pehle bookend se pehle wali kitaabein chhoot jaati hain, chahe hissa lamba ho.

### Brute force

Har check ke liye uski jagahon par chalo aur bookends ke beech ki kitaabein jodo. 60000 jagah wale 60000 checks me ye karib 3.6 billion steps hain.

### Optimal

Kitaabon ko prefix array me gino. Left se ek baar chalkar har jagah par ya usse pehle ka aakhri bookend rakho, aur right se ek baar chalkar agla bookend. Check ke liye `l` se agla bookend aur `r` tak ka aakhri bookend lo. Pehla agar aakhri se pehle hai to dono book counts ghata do.

## Code likho

Input padho, `countHeld` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-books-held-between-boo-run]]

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: bina jaanche ghatana ki pehla bookend aakhri se pehle hai ya nahi. Bina bookend wala hissa tab negative number deta hai.

**Har range ko uske bahari markers tak sikodo, baaki kaam prefix count kar deta hai.**
