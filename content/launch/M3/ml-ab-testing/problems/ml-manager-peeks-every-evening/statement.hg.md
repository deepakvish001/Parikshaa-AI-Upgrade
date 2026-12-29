Simulated A/A runs se roz check karne ke false alarms naapo aur unhe seemit karne wali line dhundo.

Har shaam ek **gain**: page B ke orders minus page A. `R` runs me dono pages **same** hain, to har alarm jhootha. Shaam $d$ ke gain ka mean 0 aur variance $v_d$ pata hai, shaamein independent. Shaam $d$ ke baad:

$$z_d = \frac{g_1 + g_2 + \dots + g_d}{\sqrt{v_1 + v_2 + \dots + v_d}}$$

$|z_d|$ `line` se bada ho to us shaam **alarm** (saari shaamon ki ek line).

**`peeking_report(gains, var, line, percent)` likho.** `gains` `(R, D)`, har row ek run; `var` `(D,)`.

**Teen numbers return karo:**

1. un runs ka share jinme kam se kam ek shaam alarm aaya;
2. un ka share jinme aakhri shaam alarm aaya;
3. 0 ya zyada ki sabse chhoti line jisse in runs me zyada se zyada `percent` percent me kisi bhi shaam alarm aaye.

`percent` poora number hai. Inputs ko mat badalna.
