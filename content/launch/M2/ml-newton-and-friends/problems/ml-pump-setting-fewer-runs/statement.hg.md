Gaon ke ek pump par ek dial hai. Setting $x$ par pressure $f(x)$ se galat hota hai: 0 matlab bilkul sahi, plus sign matlab zyada. $f$ ka formula kisi ko nahi pata. $f(x)$ jaanne ka ek hi tareeka hai, ek **test run**, aur har run mein das minute lagte hain.

Ek doosra meter bhi hai jo kisi setting par slope $f'(x)$ dikhata hai. Use ek baar chalane mein bhi ek test run lagta hai. Humein jaanna hai ki dhoondhne ka kaunsa tareeka kam runs leta hai.

**Do functions likho.** Dono sabse nayi setting aur ek shabd return karte hain: `found`, `spent` ya `flat`.

**`by_chord(f, x0, x1, tol, limit)`** slope kabhi nahi dekhta. Pehle `x0` chalao, phir `x1` chalao. Phir chalayi gayi aakhri do settings ko dekh kar ye dohrao:

1. Agar sabse nayi miss mein $|f| \le$ `tol` hai, to `found` ke saath ruko.
2. Agar `limit` runs lag chuke hain, to `spent` ke saath ruko.
3. Agar aakhri do readings ka farq $10^{-9}$ ya usse kam hai, to `flat` ke saath ruko.
4. Aakhri do points se seedhi line kheencho. Jis setting par ye line 0 se milti hai, use chalao. Ab wahi sabse nayi setting hai.

**`by_slope(f, slope, x1, tol, limit)`** akele `x1` se shuru hota hai. Pehle `x1` chalao. Phir ye dohrao:

1. Agar sabse nayi miss mein $|f| \le$ `tol` hai, to `found` ke saath ruko.
2. Agar `limit` runs lag chuke hain, to `spent` ke saath ruko.
3. Sabse nayi setting par `slope` padho. Agar uska size $10^{-9}$ ya usse kam hai, to `flat` ke saath ruko.
4. Agar ab `limit` runs lag chuke hain, to `spent` ke saath ruko.
5. Sabse naye point se is slope wali seedhi line jis setting par 0 se milti hai, use chalao. Ab wahi sabse nayi setting hai.

`f` aur `slope` functions hain jo ek number lete hain aur ek number dete hain. Tumhare functions ke aas paas ka program unki **har call** ginta hai, wo ginti print karta hai, aur aisi koi call nahi chahta jo niyam nahi maangte.
