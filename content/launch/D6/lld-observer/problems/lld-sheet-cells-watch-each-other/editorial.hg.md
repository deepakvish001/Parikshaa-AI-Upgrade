## Samasya

**Badlaav ke baad har formula sach rahe, koi cell do baar compute na ho aur koi watcher aadhi bani sheet na dekhe.**

```text
Input                    Output
7                        - | -
set a1 5                 b1 | -
formula b1 sum 2 a1 a2   c1 | -
formula c1 sum 1 b1      b1 c1 | c1=7/a1=7
watch c1 a1              loop - | -
set a1 7                 7
formula a1 sum 1 a1
value c1
```

Naya a1 b1 ko badalta hai, aur b1 c1 ko. c1 ke watcher ko ek baar bataya jaata hai, aakhir mein.

## Samasya samjho

- Inputs aur users ek hi link ke do sire hain, isliye ek hi method, `follow`, dono badalta hai.
- Cell apne inputs ka observer hai, aur uske users khud use dekhte hain.
- Jo cells ek cell ke peeche hain, theek wahi uske input nahi ban sakte.

> **Note:** Jab padhne wale ko kuch cells naye aur kuch purane dikhein to use glitch kehte hain. Watchers par alag doosra chakkar ise rok deta hai.

## Hal tak pahuncho

### Example 1: school trip ka kharcha

Bus har bachche ke 40 leti hai, khaana har bachche ka 10 hai, aur total dono jodta hai. Bachche 2 se 3 hote hain. Bus turant total ko bataye to total 120 + 20 = 140 hai, phir khaana badalne par 150. Sahi kram mein bus aur khaana pehle aate hain, aur total ek baar compute hota hai: 150.

**Kyun ye example?** Total se usi cell tak do raaste hain, aur laaparwah watcher ko wahi galat 140 dikhta.

### Brute force

Saare formulas phir se compute karo jab tak kuch hilna band na ho. Aakhir mein numbers sahi hain, par compute ki ginti sheet ke saath badhti hai, badlaav ke saath nahi.

### Optimal

Badle hue cell se users par depth first chalo, aur khatm hone ka kram ulta karo: ab har input apne users se pehle hai. Us par ek baar chalo. Cell ko tabhi compute karo jab uska koi input badle hue cells mein ho. Phir badle hue cells ko sort karke unke watchers ko batao. Yahi walk kuch bhi chhoone se pehle loop bhi pakad leta hai.

```text
   Sheet ----------> Cell ------------------>  «interface»
   setNumber   0..*   value, inputs    0..1     Formula
   setFormula         users                   inputs, compute
   value, watch        |   |  ^                    ^
                       |   +--+                    |
                       |   users: the cells    Recipe (the program's)
                       |   that watch this one
                       v 0..*
                   «interface» CellWatcher <--- Eye (the program's)
                     changed(cell, value)
```

## Code likho

Ek `Sheet` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(reachable cells and links) for a change hai aur extra space O(cells + links) hai.

Aam galti: Ek cell ke `changed` se seedhe agle ka `compute` call karna. Ye saada observer hai aur seedhi chain ke liye theek hai, par do inputs wala cell do baar compute hota hai.

**Jab observers ek doosre ko dekhte hon, pehle kram banao, phir compute karo, phir batao.**
