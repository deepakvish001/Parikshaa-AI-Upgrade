## Samasya

**Parchiyon ka aisa board likho jo bharne par sabse der se unused parchi hataye.**

```text
Input    Output
2 6      10
W 1 10   -1
W 2 20   30
L 1
W 3 30
L 2
L 3
```

Book 1 aur 2 likhi jaati hain, phir book 1 padhi jaati hai. Book 3 likhne ko jagah chahiye, aur ab book 2 sabse der se unused hai, to wo hatti hai. Isliye `L 2` par -1 aata hai.

## Samasya samjho

- `W book shelf` parchi jodta ya badalta hai aur use gina jaata hai.
- `L book` shelf print karta hai aur use tabhi gina jaata hai jab parchi ho.
- Parchi tabhi phenki jaati hai jab bhare board par nayi book aaye.

> **Note:** Board par pehle se maujood book ki shelf badalne se koi doosri parchi nahi hatti.

## Hal tak pahuncho

### Example 1: do jagah wala board aur ek update

2 jagah lo, book 5 aur 6 likho, phir 5 ko nayi shelf ke saath dobara likho. Ab 6 sabse purani hai. Book 7 likhne par 6 hatti hai aur 5 rehti hai.

**Kyun ye example?** Isse dikhta hai ki update bhi use gina jaata hai.

### Brute force

Sabse purani parchi ko aage rakh kar ek list banao aur har operation par use scan karo. 25000 parchiyon aur 25000 operations par ye karodon steps hain.

### Optimal

Book se chain ke node tak ek map rakho, chain dono taraf judi ho. Chain aakhri use ke kram me rehti hai. Hit par node nikal kar taaze sire par jodo. Chain lambi ho jaaye to purane sire wala node aur uski map key hatao. Do dummy sire, ya ek dummy wala gola, saare special cases khatam kar dete hain.

## Code likho

Ek `BoardSlips` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:librarian-desk-board-slips-run]]

Time complexity O(q) hai aur extra space O(capacity) hai.

Aam galti: safal `lookUp` ya update par parchi ko aage khiskana bhool jaana.

**Map dhoondhta hai, do-taraf wali chain kram rakhti hai.**
