Model ke weights pata hote hain, par layer se guzarne wali values har input ke saath badalti hain. Unka ruler tay karne se pehle hum kuch **calibration batches** chala kar dekhte hain. Ek ajeeb value ruler ko bigaad sakti hai, isliye hum `lo` se `hi` tak ki range chunne ke teen tareeke compare karte hain:

1. **all-time**: `lo` saare batches ki sabse chhoti value hai, `hi` sabse badi.
2. **moving average**: pehle batch ki sabse chhoti aur sabse badi value se shuru karo. Uske baad har batch ke liye, kram se, uski apni sabse chhoti aur sabse badi value milao: $\mathrm{lo} = m \cdot \mathrm{lo} + (1 - m) \cdot \min(\mathrm{batch})$ aur $\mathrm{hi} = m \cdot \mathrm{hi} + (1 - m) \cdot \max(\mathrm{batch})$.
3. **percentile**: saare batches ki values ek saath rakho aur sort karo. `lo` `p`-th percentile hai aur `hi` `(100 - p)`-th. $N$ values ko 0 se number do, to $q$-th percentile jagah $(N - 1) \cdot q / 100$ par hota hai; do jagahon ke beech wo unki values ko jodne wali seedhi line par hota hai (`np.percentile` ka default).

Ant mein teeno ranges ko itna **badhao ki 0 andar ho**: `lo` ban jaata hai `lo` aur 0 mein se chhota, `hi` ban jaata hai `hi` aur 0 mein se bada. `b` bits ke liye scale hai

$$\mathrm{scale} = \frac{\mathrm{hi} - \mathrm{lo}}{2^b - 1}$$

ya 1, agar `lo` aur `hi` dono 0 hain. Phir `unseen` ko dekho, yaani baad mein aayi values. Value **cut off** hai agar wo badhai hui range ke `lo - 1e-9` se neeche ya `hi + 1e-9` se upar hai.

**`three_ranges(batches, m, p, b, unseen)` likho.** `batches` 2-D float array hai jiski har row ek batch hai, `unseen` 1-D float array hai. 3 by 4 array return karo: upar ke kram mein har tareeke ki ek row, jisme `lo`, `hi`, scale aur cut off hui unseen values ka hissa (0 se 1) ho. Inputs ko mat badalna.
