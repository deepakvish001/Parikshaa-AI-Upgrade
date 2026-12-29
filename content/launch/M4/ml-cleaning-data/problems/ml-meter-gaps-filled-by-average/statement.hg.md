Har ghante ki meter readings ke array mein har missing value ko maujood values ke average se bharo.

Missing ghante mein `nan` hota hai, "not a number", missing value ke liye NumPy ka nishaan. Jis jod mein `nan` ho wo `nan` hota hai, aur `nan == nan` `False` hai. Gaps dhoondhne ke liye `np.isnan(readings)` use karo, jo har gap par `True` deta hai.

**`fill_gaps(readings)` likho.** `readings` 1-D float array hai. Usi lambai ka **naya array return karo** jisme har gap mein ye ho:

$$\text{average} = \frac{\text{sum of the present readings}}{\text{number of present readings}}$$

- Maujood readings waisi hi rehti hain.
- `0` ek asli reading hai, gap nahi.
- Agar saari readings missing hain to har jagah `0` bharo.

`readings` ko mat badalna: program tumhare call ke baad uske gaps ginta hai.
