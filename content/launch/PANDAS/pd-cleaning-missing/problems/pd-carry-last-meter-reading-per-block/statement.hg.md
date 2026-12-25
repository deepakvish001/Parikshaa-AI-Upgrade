Har hostel block ka apna paani ka meter hai. Ek ladka ghoom kar ek saanjha log likhta hai, purani line pehle: `block` aur uske meter ki `reading`. Alag blocks ki lines mili-juli hoti hain. Kabhi wo block to likhta hai par reading bhool jaata hai (`NaN`).

Bhooli hui reading ko **usi block ke liye pehle likhi gayi aakhri reading** maana jaata hai. Agar us block ki pehle koi reading nahi, to wo missing hi rehti hai.

**`fill_readings(df)` likho. `df` mein `block` (text) aur `reading` (number) columns hain. Bhari hui readings ko list ya Series mein lautao, log ki har line ke liye ek, log ke hi order mein.**

Diya hua program missing value ko `NaN` print karta hai.
