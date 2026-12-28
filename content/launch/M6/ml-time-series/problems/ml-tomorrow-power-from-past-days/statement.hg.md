Ek sheher ka bijli office har din ka load pichhle dinon se andaaza lagana chahta hai. Andaaza lagane wale program ko ek table chahiye jisme har din ki ek row ho.

Din $t$ ki row mein, isi kram mein, ye hota hai:

- `lags` ke har `g` ke liye, diye gaye kram mein: din $t$ se `g` din pehle ka load;
- din $t$ se pehle aane wale `window` dinon ke load ka **mean**:

$$m_t = \frac{1}{w} \sum_{j=1}^{w} x_{t-j}$$

Yahan $x_t$ din $t$ ka load hai, $w$ matlab `window`, aur din 0 se gine jaate hain. Row ka **target** khud $x_t$ hai. Kisi din ki row tabhi banti hai jab ye saare pichhle din maujood hon, isliye shuru ke dinon ki row nahi hoti.

Starter mein iska program pehle se hai, par kuch galat hai. Office jab use purane record par aazmata hai, to andaaze lagbhag perfect dikhte hain. Jab asli kal ke liye chalata hai, to andaaze kharab nikalte hain.

**Galti dhoondho aur `power_table(load, lags, window)` theek karo.** `load` poore ya decimal numbers ka 1-D array hai, `lags` alag alag poore numbers ki list hai. Table (2-D array, jis din ki row banti hai uski ek row, din kram mein) aur targets ka 1-D array return karo. Agar kisi din ki row nahi banti, to dono mein 0 rows hon. Inputs ko mat badalna.
