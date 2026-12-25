Warden ke paas hostel ka study register hai. Har row mein ek student, uska room number aur is hafte ke padhai ke hours hain.

**Function `study_gap(df)` likho.** `df` mein columns `student` (text), `room` (int) aur `hours` (int) hain. Ek DataFrame return karo jisme **wahi rows usi order mein** hon aur do columns zyada hon:

- `gap`: student ke room ka sabse bada `hours` minus student ka apna `hours`;
- `above`: `True` agar student ke `hours` room ke average se **strictly zyada** hain, warna `False`.

Function ke aas paas ka program likha hua hai. Wo tumhare result ki har row ke liye `student gap above` print karta hai, jahan `above` ko `YES` ya `NO` likha jaata hai.
