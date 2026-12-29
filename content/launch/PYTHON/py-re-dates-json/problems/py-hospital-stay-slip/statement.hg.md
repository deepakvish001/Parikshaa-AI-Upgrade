Admit hone aur jaane ke waqt se discharge slip print karo, dono `dd/mm/yyyy HH:MM` me (24-hour clock).

**Function `slip(admit, leave)` likho** jo ek line **return kare** jisme ye parts single space se alag hon:

1. jaane ki date `yyyy-mm-dd` me;
2. uska weekday `Mon`, `Tue`, `Wed`, `Thu`, `Fri`, `Sat` ya `Sun`;
3. kitna ruke, `Dd Hh Mm` me (24 ghante ke poore din, phir ghante, phir minute), jaise `2d 0h 5m`;
4. nights: stay ke dauraan date kitni baar badli;
5. Sundays: stay ne kitni Sunday dates ko chhua, pehli aur aakhri date bhi gino.

Agar koi date calendar me hoti hi nahi, ya jaane ka waqt admission se pehle hai, to `INVALID` return karo. Usi minute par jaana valid hai.
