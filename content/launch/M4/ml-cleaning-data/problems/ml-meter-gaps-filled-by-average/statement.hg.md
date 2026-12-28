Bhopal mein Farida ka bijli meter har ghante ke units likhta hai. Line mein gadbad ho to us ghante ki reading kho jaati hai aur array mein uski jagah `nan` rehta hai.

`nan` ka matlab hai "not a number": NumPy mein missing value ka nishaan. Iski do baatein: jis sum mein ek bhi `nan` ho wo sum `nan` hai, aur `nan == nan` ka jawab `False` hai. Gaps dhoondhne ke liye `np.isnan(readings)` lo, jo har gap par `True` deta hai.

**`fill_gaps(readings)` likho.** `readings` ek 1-D float array hai. Utni hi lambai ka naya array return karo jisme har gap mein maujood readings ka average ho:

$$\text{average} = \frac{\text{sum of the present readings}}{\text{number of present readings}}$$

Maujood readings waisi hi rahengi. `0` ek asli reading hai, gap nahi. Agar saari readings missing hon, to har jagah `0` bharo.

`readings` ko khud mat badalna: program tumhare call ke baad uske gaps ginta hai.
