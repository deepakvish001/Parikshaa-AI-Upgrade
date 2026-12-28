Ek sheher ki film society har show ke baad ek card deti hai, aur members us par 1 se 5 stars likhte hain, aadhe stars bhi chalte hain. Society andaza lagana chahti hai ki member us film ko kya **deta** jo usne dekhi hi nahi.

Kuch members dildaar hain aur kuch sakht. Kuch films lagbhag sabko pasand aati hain. Har member har film nahi dekhta, aur **koi bhi film yunhi nahi chunta**: kuch data sets mein sakht members zyadatar achhi films dekhne jaate hain, aur dildaar members kharab films bhi jhel lete hain.

**`guess_stars(member, film, stars, n_members, n_films, ask_member, ask_film)` likho.** Pehle teen barabar length ke 1-D arrays hain, yaani bhare hue cards. Aakhri do un pairs ke 1-D arrays hain jinka andaza lagana hai. Har pair ke liye ek number return karo. Sawaal wale member ya film ka **ek bhi card na ho**, ye ho sakta hai.

Yahan ek hi sahi jawab nahi hai. Society ne poochhe gaye pairs ke asli stars alag rakhe hain. Tumhare andaze $\hat r_i$ in asli stars $r_i$ se compare hote hain:

$$\text{RMSE} = \sqrt{\frac{1}{q} \sum_{i=1}^{q} (\hat r_i - r_i)^2}$$

Test tab pass hota hai jab RMSE **`bar` se zyada na ho**, jo input mein diya gaya number hai. Sabse chhote tests ko chhod kar, sabko saare stars ka average dene se bar tak nahi pahunchte, aur film ka apna average dene se bhi nahi. Koi bhi tareeka chalega jo tez ho; random numbers ki zaroorat nahi.
