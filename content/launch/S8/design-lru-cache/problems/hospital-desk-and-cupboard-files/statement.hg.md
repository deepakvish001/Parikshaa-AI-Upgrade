Do level ka storage design karo jisme haal me khuli files desk par rahein aur purani almari me jaayein.

Desk par zyada se zyada `d` files aati hain aur almari me zyada se zyada `c`. Baaki saari files record room me hain.

`openFile(patient)`:

- Pehle batata hai ki file abhi kahan hai: `1` desk par, `2` almari me, `0` record room me.
- Phir file desk par **sabse haal me khuli** file ban kar aati hai.
- Ab desk par `d` se zyada files ho to desk ki sabse pehle khuli file almari me jaati hai.
- Ab almari me `c` se zyada files ho to jo file **almari me sabse pehle gayi thi** wo record room wapas jaati hai.

Almari se aane wali file pehle wahan se nikalti hai, to uski jagah khaali ho jaati hai.

**Class `FileDesk` likho**, constructor `FileDesk(d, c)` aur method `openFile(patient)` ke saath, O(1) average time me. Python aur C: `open_file` (C: `desk_new`, `desk_open_file`).
