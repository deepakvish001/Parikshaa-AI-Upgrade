## Samasya

**Har shape har painter se banne do, bina har jode ki class ke.**

```text
Input                  Output
9                      xxxx
text ink x             xxxx
code thread            ..x
box wall ink 4 2       .xx
stairs steps ink 3     xxx
draw wall              2.1x
draw steps             1.2x
stairs knit thread 3   3x
draw knit              6
cells knit
```

Wall aur steps text painter lete hain. Doosri stairs code painter leti hai, aur class `Stairs` wahi hai.

## Samasya samjho

- `Box` aur `Stairs` sides, rows aur badhne ke baare mein jaante hain.
- `TextPainter` aur `CodePainter` jaante hain ki ek row kaisi dikhti hai.
- Dono ek method par milte hain, `row(gap, length)`.

> **Note:** Ye Bridge pattern hai: do families jo alag alag badhti hain, inheritance se nahi, ek field se judi hui.

## Hal tak pahuncho

### Example 1: khidki ki grille, kaagaz par aur workshop mein

2 by 1 ka box mark `o` ke saath `oo` deta hai. Code painter ke saath `2x`. `grow(3)` ke baad teen rows `oooooo` ki aur teen rows `6x` ki milti hain.

**Kyun ye example?** Sides ek jagah badalti hain, aur dono drawings saath chalti hain.

### Brute force

`TextBox`, `CodeBox`, `TextStairs` aur `CodeStairs` likho. Badhne ka niyam ab har ek mein likha hai. Teesra painter matlab do aur classes, aur program ka painter to lag hi nahi sakta.

### Optimal

Painter ko shape ke ek field mein rakho. `draw` rows par chalta hai aur har row painter se maangta hai. Do shapes aur do painters matlab chaar chhoti classes, aur kisi bhi taraf ki agli cheez bas ek aur class. Program ke `Comb` aur `StitchPainter` turant tumhari classes ke saath chalte hain.

```text
     «interface»                      «interface»
        Shape                           Painter
  draw, grow, cells   --- has a -->  row(gap, length)
    ^     ^     ^                     ^     ^     ^
    |     |     |                     |     |     |
   Box Stairs  Comb        TextPainter CodePainter StitchPainter
              (program's)                          (program's)
```

## Code likho

Ek `Box` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r) rows for a drawing hai aur extra space O(r) hai.

Aam galti: Painter ki class dekhkar row shape ke andar hi banana. Tumhare likhe painters par chal jaata hai aur pehle naye painter par fail.

**Jab do cheezein alag wajah se badalti hain, to dono ko apni family do aur ek ko doosre ko rakhne do.**
