Kuch naam wali aur bahut bina naam wali temple bell recordings se **har bina naam recording ki dhun batao**.

**`name_tunes(train, labels, queries, k)` likho.** `train`, `queries` alag-alag lambai ke 1-D float arrays ki lists hain (second mein kai baar loudness). `labels` 1-D whole-number array: har `train` row ki dhun (`0` se `k - 1`). Har `queries` row ki ek dhun order mein return karo.

Data ke baare mein:

- Dhun strikes ka fixed order hai, halke ya tez; har strike turant tez hota hai phir dheere marta hai.
- Alag log bajate hain: koi tez, koi dheema, aur zyadatar dhun ke **beech mein** raftaar badal dete hain, isliye ek dhun ki recordings ki lambai kam hi milti hai.
- Phone hamesha ghanti se same doori par nahi, sadak ka shor hai, aur recording ke shuru ya aakhir mein khamoshi ho sakti hai.

File ke saare cases par:

$$\text{score} = \frac{\text{recordings named right}}{\text{all recordings to be named}}$$

Score **kam se kam 0.80** par accept. Sample jawab hamare solution ke; tumhare alag ho sakte hain. Case ke pehle do numbers ticket receipt, koi clue nahi.
