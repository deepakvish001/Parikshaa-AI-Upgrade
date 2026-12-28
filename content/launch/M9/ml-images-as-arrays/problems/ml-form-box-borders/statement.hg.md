Ek bank account kholne ke forms machine se padhta hai. Chhape hue dabbe dhoondhne ke liye wo aisi jagah dekhta hai jahan grey tezi se badalta hai.

`img` ek **`uint8`** array hai jiska shape `(H, W)` hai; row 0 sabse upar hai. Har pixel ke aas paas ke 3 by 3 pixels par do chhoti tables rakhi jaati hain, aur jo numbers milte hain unhe guna karke jod diya jaata hai, tables ko ghumaye bina:

- `gx`, baayein se daayein ka badlaav, in rows se banta hai: `-1 0 1`, `-2 0 2`, `-1 0 1`;
- `gy`, upar se neeche ka badlaav, in rows se banta hai: `-1 -2 -1`, `0 0 0`, `1 2 1`.

Form ke bahar ke pixel ka grey form ke **sabse paas wale pixel** jaisa hai. Isliye results ka shape bhi `(H, W)` hai.

Har pixel ke liye strength chahiye aur wo direction jismein form zyada chamakta jaata hai:

$$\text{strength} = \sqrt{g_x^2 + g_y^2}$$

Direction arrow $(g_x, g_y)$ ka angle hai, degrees mein, kam se kam 0 aur 360 se kam. Daayein chamak badhe to 0, **neeche** badhe to 90, baayein badhe to 180, upar badhe to 270. Jahan strength 0 ho, wahan direction 0 hai.

**`box_borders(img)` likho.** `(strength, direction)` return karo, `(H, W)` shape ke do float arrays. `img` ko mat badalna.
