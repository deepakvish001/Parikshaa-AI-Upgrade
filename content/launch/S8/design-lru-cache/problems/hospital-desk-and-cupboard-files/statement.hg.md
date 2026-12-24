Sister Kavya patient files sambhalti hain. Unke desk par zyada se zyada `d` files aati hain aur peeche ki almari me zyada se zyada `c`. Baaki saari files record room me hain.

`openFile(patient)` ye karta hai:

- Pehle batata hai ki file abhi kahan hai: `1` desk par, `2` almari me, `0` record room me.
- Phir file desk par **sabse haal me khuli** file ban kar aati hai.
- Ab desk par `d` se zyada files ho to desk ki sabse pehle khuli file almari me jaati hai.
- Ab almari me `c` se zyada files ho to jo file **almari me sabse pehle gayi thi** wo record room wapas jaati hai.

Almari se aane wali file pehle almari se nikalti hai, to doosri file ke andar aane se pehle uski jagah khaali ho jaati hai.

**Class `FileDesk` likho**, constructor `FileDesk(d, c)` aur method `openFile(patient)` ke saath, O(1) average time me. Python aur C me method `open_file` hai (C: `desk_new`, `desk_open_file`).
