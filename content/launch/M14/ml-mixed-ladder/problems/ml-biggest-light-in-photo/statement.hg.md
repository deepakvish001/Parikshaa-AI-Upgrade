Andheri photo mein jude hue roshan hisse gino aur sabse bada dhundho.

**`count_lamps(photo, level)` likho.** `photo` brightness 0 se 255 ki 2-D integer array (`rows` by `cols`) hai. Pixel **lit** hai jab brightness **kam se kam** `level` ho. Jo lit pixels **side ya kone se chhoote** hain, seedhe ya chain se, wo ek lamp. Photo ka kinara asli kinara hai: wrap-around nahi.

**Chaar numbers return karo:**

1. lamps ki ginti;
2. sabse bade lamp ke pixels;
3. aur 4. uske **bright centre** ki row aur column (0 se).

$v_p$ pixel $p$ ki brightness ho, us lamp ke pixels par jod:

$$\text{row} = \frac{\sum_p v_p \cdot \text{row}_p}{\sum_p v_p}, \quad \text{column} = \frac{\sum_p v_p \cdot \text{col}_p}{\sum_p v_p}$$

Kai lamps mein sabse zyada pixels hon to wo lo jiska pehla pixel row-row, baayein se daayein padhne par sabse pehle aaye. Kuch lit na ho to `0, 0, -1, -1` return karo. Photo ko mat badalna.
