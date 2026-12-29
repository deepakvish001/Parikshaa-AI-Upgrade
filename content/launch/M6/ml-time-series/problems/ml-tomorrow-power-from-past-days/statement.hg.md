Load forecasting ka feature builder theek karo: purane records par guesses lagbhag perfect, asli kal par kharab.

Din $t$ ki row mein isi kram mein:

- `lags` ke har `g` ke liye, diye kram mein: din $t$ se `g` din pehle ka load;
- din $t$ se **pehle** ke `window` dinon ka **mean** load:

$$m_t = \frac{1}{w} \sum_{j=1}^{w} x_{t-j}$$

$x_t$ din $t$ ka load, $w$ `window`, din 0 se. Row ka **target** khud $x_t$ hai. Din ko row tabhi milti hai jab ye saare beete din hon.

**Galti dhoondho aur `power_table(load, lags, window)` theek karo.** `load` poore ya decimal numbers ka 1-D array, `lags` alag poore numbers ki list. **Table** (2-D, row wale har din ki ek row, kram mein) **aur targets ka 1-D array return karo**. Kisi din ki row na ho to dono mein 0 rows. Inputs mat badalna.
