Wardha ka ek hostel har student ke liye numbers ki ek row rakhta hai. Model pichhle saal ke students se seekhta hai, ye **train** rows hain. Phir use is saal ke students par parkha jaata hai, ye **test** rows hain.

Usse pehle har column ko ek jaise scale par laaya jaata hai. Scaler kuch rows se ek column ke do numbers seekhta hai: mean $\mu$ aur failaav $\sigma$, jahan $r$ un rows ki ginti hai:

$$\mu = \frac{1}{r} \sum_{i=1}^{r} x_i, \qquad \sigma = \sqrt{\frac{1}{r} \sum_{i=1}^{r} (x_i - \mu)^2}$$

Phir value $x$ ban jaati hai $z = (x - \mu) / \sigma$. Scaler jin values se seekhta hai, wo kisi column mein sab **barabar** hon, to us column ke liye wo $\sigma = 1$ leta hai.

Do logon ne **test** rows ko scale kiya:

- Asha ka scaler sirf train rows se seekha;
- Bharat ka scaler saari rows se seekha, train aur test saath mein, yaani usne wo students pehle hi dekh liye jin par use parkha jaayega.

Column $j$ ka shift test rows par dono ke results ke beech ki sabse badi doori hai:

$$\text{shift}_j = \max_{i \in \text{test}} |z^{Asha}_{ij} - z^{Bharat}_{ij}|$$

**`scaler_shift(train, test)` likho.** Dono 2-D float arrays hain aur dono mein columns barabar hain. Har column ka shift ek 1-D array mein return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
