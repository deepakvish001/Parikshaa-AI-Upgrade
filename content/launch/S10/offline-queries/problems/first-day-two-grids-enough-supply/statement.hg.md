`n` substations hain. Substation `i`, `c_i` units de sakta hai. Har din ek nayi power line chalu hoti hai: din `i` par `i`-vi line do substations ko jodti hai.

Lines se seedhe ya doosron ke through jude substations ek **grid** banate hain. Grid apne substations ka total de sakta hai.

Ek planner do substations `a` aur `b` aur ek amount `need` ke baare me poochhta hai. Kisi din ka **joint supply**, `a` ke grid aur `b` ke grid ka total hai. Agar dono ek hi grid me hain to wo grid **ek hi baar** gina jaata hai.

**Har sawaal ke liye wo pehla din batao jab joint supply kam se kam `need` ho.** Din `0` matlab kisi line se pehle. Agar aisa kabhi nahi hota, to jawab `-1` hai.

Function `firstDays(supply, us, vs, asks_a, asks_b, needs)` likho (Python aur C me: `first_days`) jo har sawaal ka ek din lautaye.
