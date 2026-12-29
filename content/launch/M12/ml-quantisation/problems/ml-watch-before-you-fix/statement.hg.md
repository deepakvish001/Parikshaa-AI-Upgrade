**Calibration batches** se activations ki quantisation range teen tareekon se chuno, aur dekho baad ki kitni values bahar girti hain.

Ek ajeeb value range bigaad sakti hai, isliye compare karo:

1. **all-time**: `lo` saare batches ki sabse chhoti value, `hi` sabse badi.
2. **moving average**: pehle batch ki sabse chhoti aur badi value se shuru. Baad ke har batch ke liye, order me: $\mathrm{lo} = m \cdot \mathrm{lo} + (1 - m) \cdot \min(\mathrm{batch})$ aur $\mathrm{hi} = m \cdot \mathrm{hi} + (1 - m) \cdot \max(\mathrm{batch})$.
3. **percentile**: saare batches milakar sort karo. `lo` `p`-th percentile aur `hi` `(100 - p)`-th. 0 se numbered $N$ values me $q$-th percentile jagah $(N - 1) \cdot q / 100$ par hai; do jagahon ke beech wo unki values ke beech seedhi line par hai (`np.percentile` ka default).

Ant me teeno ranges ko **0 shamil karne tak chauda** karo: `lo` `lo` aur 0 me chhota, `hi` `hi` aur 0 me bada. `b` bits ka scale hai

$$\mathrm{scale} = \frac{\mathrm{hi} - \mathrm{lo}}{2^b - 1}$$

ya 1, agar `lo` aur `hi` dono 0 hon. Phir `unseen` dekho, baad me aayi values. Value **cut off** hai agar chaudi range me `lo - 1e-9` se neeche ya `hi + 1e-9` se upar ho.

**`three_ranges(batches, m, p, b, unseen)` likho.** `batches` har row me ek batch wala 2-D float array hai, `unseen` 1-D float array. 3 by 4 array return karo: upar wale order me har tareeke ki row me `lo`, `hi`, scale aur cut off unseen values ka hissa (0 se 1). Inputs ko mat badalna.
