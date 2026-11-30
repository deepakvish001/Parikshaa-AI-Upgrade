`continue` sirf **is round ka baaki hissa** chhodta hai; loop agle round par chala jaata hai. `for` loop me update (`i++`) phir bhi chalta hai.

Udaharan 2 sensor ki n readings padhta hai. 0 ya usse kam value kharab hai: wo gini jaati hai, jodi nahi. Readings `4 -2 7 0 -5 3` ke liye:

| x | acchi? | sum | skipped |
|---|---|---|---|
| 4 | haan | 4 | 0 |
| -2 | nahi, `continue` | 4 | 1 |
| 7 | haan | 11 | 1 |
| 0 | nahi, `continue` | 11 | 2 |
| -5 | nahi, `continue` | 11 | 3 |
| 3 | haan | 14 | 3 |

Output hai `14 3`.

Acche hisse ke chaaron taraf `if` bhi chal jaata. `continue` tab kaam ka hai jab bura case test karna chhota ho: pehle use jaancho aur `continue`, aur body ka baaki hissa seedha rehta hai. Is shuruaati test ko **guard** kehte hain.

**`while` loop me dhyaan:** wahan update body me ek normal line hai. Agar `continue` uske upar se kood jaaye, to loop kabhi khatam nahi hota. Update ko `continue` se **pehle** rakho, ya `for` loop use karo.
