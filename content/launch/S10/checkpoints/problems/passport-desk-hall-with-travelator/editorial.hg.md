## Samasya

**Desk ka hall aur ek free corridor chuno taaki hall ka kharcha plus saara walking sabse kam ho.**

```text
Input      Output
4          11 2
5 1 1 1
20 0 0 0
1 2 2
2 3 10
2 4 1
```

Hall 2 me walks 21 hain. Corridor 1-2 ke peeche 5 passengers hain aur wo 10 bachata hai, to total 11 hai.

## Samasya samjho

- Har passenger ek hi hall tak jaata hai.
- Travelator theek ek corridor par hai, aur wo tum chunte ho.
- Desk wale hall ka kharcha ek baar judta hai.

> **Note:** Travelator `w` guna desk se door wali side ke passengers bachata hai.

## Hal tak pahuncho

### Example 1: door ek lamba corridor

Halls line 1-2-3-4 me hain aur dono ends par 50 passengers hain. Corridor 3-4 me 1000 second lagte hain. Desk hall 1 me ho to travelator wahan lagta hai aur 50000 bachata hai, jabki wo desk ko chhoota bhi nahi.

**Kyun ye example?** Best corridor kahin bhi ho sakta hai, sirf desk ke paas nahi.

### Brute force

Har hall aur har corridor try karo aur saare walks jodo. Ye karib `n^3` steps hain.

### Optimal

Tree ko hall 1 par root karo aur har subtree ke passengers gino. Desk ko child par le jaane se walking sum `w × (P - 2 × sub)` se badalta hai. Bachat ke liye har hall ke neeche ka best corridor rakho. Upar se child ko in me se best milta hai: parent tak ka apna corridor, jo parent ko upar se mila, aur best sibling branch. Top do branches rakhne se sibling O(1) me milta hai. Phir har hall check karo.

## Code likho

Input padho, `bestDesk` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:passport-desk-hall-with-travel-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: pehle hall chunna aur travelator baad me. Sabse sasti jodi me hall alag ho sakta hai.

**Har root ke liye neeche se lo aur upar wala neeche bhejo.**
