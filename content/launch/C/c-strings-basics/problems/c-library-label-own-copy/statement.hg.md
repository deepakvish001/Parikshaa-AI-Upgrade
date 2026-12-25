Ek library har kitaab ke spine ke liye label print karti hai. Label mein book code ke sirf `width` characters ki jagah hai.

**`int copyLabel(char *dst, const char *src, int width)` likho.** `src` ke pehle `width` characters `dst` mein copy karo, ya `src` chhota ho to saare. Phir aakhri copy kiye character ke turant baad end mark `'\0'` lagao. Return karo ki `src` ke kitne characters fit **nahi** hue (sab fit ho gaye to `0`).

`dst` mein aur kuch mat likho: end mark ke baad ka koi byte nahi badalna chahiye. Function ke aas paas ka program pehle `dst` ko `#` se bharta hai aur ginta hai ki tumne kitne bytes badle.
