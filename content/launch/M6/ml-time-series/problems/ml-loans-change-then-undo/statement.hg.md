Rozana library loans ki series ko difference karo (pehle seasonal, phir first), aur predict kiye differences ko wapas loans mein badlo.

$y_t$ din $t$ (0 se) ke loans, $m$ `season`:

$$g_t = y_t - y_{t-m} \quad (t \ge m)$$

$$c_t = g_t - g_{t-1} \quad (t \ge m + 1)$$

`coming` mein $c$ ki agli values ke guesses hain: `coming[0]` aakhri known din ke baad pehle din ka, `coming[1]` agle ka, aur aage.

**`change_and_back(loans, season, coming)` likho.** `loans` `n` poore numbers ka 1-D array, `coming` 1-D float array. **Do 1-D float arrays return karo:**

1. known dinon ki saari $c_t$ values, kram mein (`n` `season + 1` ho to koi nahi);
2. aane wale dinon ke loans jo lambi series par upar ke do steps karne par theek `coming` wale changes dein.

Aane wala din ek season se zyada aage ho sakta hai; tab usse ek season pehle wala din bhi aane wala hai, tumhari nikaali value ke saath. Round mat karo, negative values mat kaato, inputs mat badalna.
