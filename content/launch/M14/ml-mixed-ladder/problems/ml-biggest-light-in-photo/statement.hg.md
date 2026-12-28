Diwali ki raat ek drone gaon ke maidan ki andheri photo leta hai. Photo 0 se 255 tak ki brightness values ki table hai. Mitti ke diye chhote chamakdar dhabbe dikhte hain, aur camera har jagah halka shor jod deta hai.

- Pixel **jala hua** hai jab uski brightness `level` ke **barabar ya zyada** ho.
- Do jale hue pixels ek hi diye ke hain jab wo **side ya corner se chhoote hain**, seedhe ya doosre jale pixels ki chain se.
- Photo ka kinara kinara hi hai: aakhri column pehle column ko nahi chhoota.

**`count_lamps(photo, level)` likho.** `photo` 2-D integer array hai, `rows` rows aur `cols` columns ka. Chaar numbers return karo:

1. kitne diye hain;
2. sabse bade diye mein kitne pixels hain;
3. aur 4. uske **chamak wale centre** ki row aur column.

Rows aur columns 0 se gine jaate hain. Chamak wala centre zyada bright pixels ki taraf khinchta hai. $v_p$ pixel $p$ ki brightness hai, aur sum us diye ke pixels par chalta hai:

$$\text{row} = \frac{\sum_p v_p \cdot \text{row}_p}{\sum_p v_p}, \quad \text{column} = \frac{\sum_p v_p \cdot \text{col}_p}{\sum_p v_p}$$

Agar kai diyon mein sabse zyada pixels hon, to wo lo jiska pehla pixel sabse pehle aata hai jab photo page ki tarah padhi jaaye: row by row, har row baayein se daayein. Kuch bhi jala na ho to `0, 0, -1, -1` return karo. Photo ko mat badalna.
