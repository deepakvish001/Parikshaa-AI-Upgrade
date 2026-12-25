Coal mine ke upar ek seedhi road par `n` boreholes hain, west se east tak number `1` se `n`. Borehole `i` `d[i]` metre gehra hai, aur kisi do boreholes ki depth same nahi hai.

Pump paani ko borehole `i` se borehole `j` tak sirf east ki taraf aur sirf neeche le ja sakta hai: `i < j` aur `d[i] < d[j]`.

Borehole `k` pair `(i, j)` ke **raaste me** hai agar wo road par un dono ke beech hai aur uski depth bhi un dono ki depths ke beech hai: `i < k < j` aur `d[i] < d[k] < d[j]`. Paani pehle usi me chala jaayega.

Engineers ko ek hi stop wali pipes chahiye. Isliye wo aise pairs `(i, j)` dhoondte hain jinme `i < j` aur `d[i] < d[j]` ho, aur raaste me **theek ek** borehole ho. Jin pairs ke raaste me koi borehole nahi, wo nahi ginte, aur jinke raaste me do ya zyada hain, wo bhi nahi ginte.

**Aise pairs gino.**

Function `countPairs(d)` likho (Python aur C me: `count_pairs`) jo ye ginti lautaye.
