## Samasya

**Do cell wale planks ke coverings gino jinme koi grid point chaar alag planks ko touch na kare.**

```text
Input   Output
2 4     4
....
....
```

2 by 4 floor par paanch coverings hain, aur unme se ek rule todti hai.

## Samasya samjho

- `#` cells kabhi nahi dhake jaate.
- Mount ke paas ya border wale point par chaar planks ho hi nahi sakte.
- Layouts sirf is se alag hote hain ki kaun se cells jodi me hain.

> **Note:** Layouts gino, planks rakhne ka kram nahi.

## Hal tak pahuncho

### Example 1: ek point aur uski chaar sides

Ek point ke aas paas chaar cells hain: do is column me aur do agle me. Plank yahan ke do ko jod sakta hai, wahan ke do ko, ya upar ya neeche wali row me yahan se wahan cross kar sakta hai. Chaaron me se kuch na ho to chaar planks milte hain.

**Kyun ye example?** Column bharte waqt chaar me se teen sides pata hoti hain. Sirf agle column wala plank baaki rehta hai.

### Brute force

Planks ek ek karke rakho aur aakhir me saare points check karo.

### Optimal

Ek baar me ek column bharo. State me us column ke wo cells hain jo lete planks se pehle hi bhare hain. Current column ke baaki har free cell ke liye khada plank ya right wala leta plank chuno. Jis point ke chaaron cells free hon, yahan khada plank na ho aur koi leta plank use cross na kare, usse agle column me khada plank milna hi chahiye, to use state me need ki tarah rakho. Choice tabhi sahi hai jab uske khade planks har need poori karein. Aakhir me kuch baaki nahi rehna chahiye.

## Code likho

Input padho, `countFloors` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shoot-floor-planks-no-four-cor-run]]

Time complexity O(w · S · T), S states and T ways to fill one column, both small for h = 9 hai aur extra space O(2^(2h)) hai.

Aam galti: Mount ke paas wale points par bhi rule laga dena.

**Chhote square wala rule agle column ke liye ek vaada bankar aage jaata hai.**
