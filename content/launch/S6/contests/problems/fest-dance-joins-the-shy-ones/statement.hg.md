College fest me ground ek grid hai jisme `r` rows aur `c` columns hain. Har cell inme se ek hai:

- `D`: ek student jo **pehle se dance kar raha hai**;
- `1`, `2`, `3` ya `4`: ek sharmila student. Digit `k` ka matlab: ye student tabhi nachna shuru karta hai jab **kam se kam `k` padosi** nach rahe hon;
- `.`: khaali jagah.

Padosi matlab theek upar, neeche, left aur right wale cells. Time minutes me chalta hai. Har minute par, jis bhi sharmile student ke us waqt kaafi padosi nach rahe hain, wo sab ek saath nachna shuru karte hain. Jo nachne laga wo kabhi nahi rukta.

**Batao aakhir me kitne students nach rahe hain, aur wo aakhri minute jab koi naya shuru hua.** Agar koi naya kabhi shuru nahi hota, to wo minute `0` hai.

Function `danceFloor(ground)` likho (Python aur C me: `dance_floor`) jo ye do numbers lautaye.
