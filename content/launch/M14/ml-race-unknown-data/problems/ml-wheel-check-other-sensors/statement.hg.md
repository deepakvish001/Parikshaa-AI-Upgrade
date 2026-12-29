Ek labelled box par train karke **batao ki doosre sensor boxes se guzarne wale kaunse pahiyon mein flat spot hai**.

**`flat_wheels(home, flat, box, away)` likho.** `home` `(n, d)` floats: box `0` ki readings; `flat` uske `n` labels (`1` flat spot, `0` nahi). `away` `(q, d)`, `box` 1 se `g` tak ke `q` box numbers. `q` whole numbers, 0 ya 1, return karo. Inputs ko mat badalna. Doosre boxes ke labels nahi.

Engineers ko pata hai:

- Saare boxes same model, same readings same order mein, par haath se lage: **har box ke har column ka apna zero aur scale** hai, likha nahi. 300 ek box par zyada, agle par kam ho sakta hai.
- Har jagah wahi trains: har box par, `0` par bhi, **aadhe pahiyon mein flat spot**, aur pahiye same tarah behave karte hain.
- Koi ek column faisla nahi karta; do kisme columns ke aapsi rishte mein alag hain.
- Kabhi ek column mein **ajeeb value**, baaki se hazaaron door, jabki baaki theek.
- Box `0` par train program wahan 100 mein 95 sahi, doosri jagah sikke se mushkil se behtar.

File ke saare doosre pahiyon par:

$$\text{score} = \frac{\#\{\text{wheels judged right}\}}{\#\{\text{wheels to judge}\}}$$

$\text{score} \ge 0.86$ par pass.
