Ek food app `D` shaamon tak do order pages compare karti hai. Har shaam ek **gain** deti hai: us din page B ke orders minus page A ke orders. Test ko hi test karne ke liye team ne `R` runs kiye jinme dono pages **ek jaise** the. Isliye in runs ka har alarm jhootha hai.

Pages ek jaise hon to shaam $d$ ke gain ka mean 0 hota hai aur variance $v_d$ pata hota hai, saare runs mein wahi. Shaamein independent hain, isliye variances judte hain. Shaam $d$ ke baad manager ab tak ka total gain dekhta hai, uski apni standard deviation se divide kiya hua:

$$z_d = \frac{g_1 + g_2 + \dots + g_d}{\sqrt{v_1 + v_2 + \dots + v_d}}$$

Shaam **alarm** deti hai jab $|z_d|$ `line` se bada ho. Saari shaamon ke liye ek hi line hai.

**`peeking_report(gains, var, line, percent)` likho.** `gains` ka shape `(R, D)` hai, har row ek run; `var` ka shape `(D,)` hai. Teen numbers return karo:

1. un runs ka hissa jinme kam se kam ek shaam alarm aaya,
2. un runs ka hissa jinme aakhri shaam alarm aaya,
3. sabse chhoti line, 0 ya zyada, jisse in runs mein se zyada se zyada `percent` percent mein kisi bhi shaam alarm aaye.

`percent` ek poora number hai. Inputs ko mat badalna.
