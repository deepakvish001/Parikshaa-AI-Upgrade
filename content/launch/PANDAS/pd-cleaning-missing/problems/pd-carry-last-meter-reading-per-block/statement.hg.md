**`fill_readings(df)` likho. `df` me `block` (text) aur `reading` (number) columns hain. Bhari hui readings ko list ya Series me lautao, log ki har line ke liye ek, log ke hi order me.**

Log me purani line pehle hai, aur alag blocks ki lines mili-juli hain. Missing reading (`NaN`) ko **usi block ke liye pehle likhi aakhri reading** maana jaata hai. Us block ki pehle koi reading nahi to wo missing hi rehti hai.

Diya hua program missing value ko `NaN` print karta hai.
