Ek-sign wale photos se seekh kar **har photo mein dono hand signs batao**, jahan do players ek saath deewar par do alag signs dikhate hain aur roshni jud jaati hai.

**`read_two_signs(train, labels, photos, side, k)` likho.** `train`, `photos` float arrays, har row ek photo: `side * side` brightness values, upar se row-row. `labels`: har `train` row ka sign (`0` se `k - 1`). `(len(photos), 2)` whole numbers return karo; row mein order matter nahi karta.

Data ke baare mein:

- Har sign ke beech mein same hatheli; sirf ungliyan alag.
- Torches barabar tez nahi: kamzor aadhi se kam roshni de sakti hai.
- Ek sign mein player theek beech mein khada tha. Do mein, har ek ek cell left-right aur upar-neeche off ho sakta hai, apne hisaab se.
- Ground ke lamps bhi deewar par padte hain, ek taraf zyada, har photo mein alag; camera grain jodta hai.

File ke saare cases par:

$$\text{score} = \frac{\text{photos with both signs right}}{\text{all photos to be read}}$$

Score **kam se kam 0.85** par accept. Sample jawab hamare solution ke. Case ke pehle do numbers ticket receipt, clue nahi.
