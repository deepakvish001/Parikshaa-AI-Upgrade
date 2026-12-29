**`Sheet` class likho**, jisme formula wala cell un cells ke peeche chalta hai jinse wo bana hai.

Do interfaces diye hue hain. `Formula` mein `inputs()` hai, uske cells ke naam (sab alag), aur `compute(values)`, jise in cells ki values usi kram mein milti hain aur jo ek number deta hai. `CellWatcher` mein `changed(cell, value)` hai.

- `Sheet()`: har cell seedha number `0` hai jab tak kuch aur na kaha jaaye.
- `value(cell)` abhi ki value deta hai aur kabhi kuch compute nahi karta.
- `setNumber(cell, number)` cell ko seedha number banata hai. Uska formula tha to hat jaata hai.
- `setFormula(cell, formula)` cell ko, jo pehle tha uski jagah, formula deta hai aur `true` lautata hai. Agar cell tab khud par hi tikne lage, seedhe ya doosre cells ke zariye, to `false` lautata hai: kuch nahi badalta aur kuch compute nahi hota.
- `watch(cell, watcher)` bahar ka watcher jodta hai. Wahi watcher do baar joda ja sakta hai, tab use do baar bataya jaata hai.

Ek `setNumber` ya `setFormula` mein kya hota hai:

1. Naya formula ek baar compute hota hai, abhi ki values ke saath.
2. Koi bhi doosra cell tabhi compute hota hai jab is call mein **uske kam se kam ek input ki value badli ho**. Wo **ek hi baar** compute hota hai, jab uske saare inputs ki aakhri value aa chuki ho.
3. Jab saare cells tay ho jaayein tab watchers ko bataya jaata hai: jis bhi cell ki value call se pehle wali se alag hai, uske har watcher ko ek `changed`. Cells alphabetical kram mein, ek cell ke watchers jodne ke kram mein. Watcher sheet se koi bhi value pooch sakta hai; wo kuch badalta nahi.

Program ke formulas har `compute` likh lete hain, aur uske watchers ek doosra cell padhte hain. Python mein methods `set_number` aur `set_formula` hain.
