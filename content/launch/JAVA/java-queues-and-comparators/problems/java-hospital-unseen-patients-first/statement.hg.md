Class `WaitingRoom` likho, `void arrive(String name, int danger, Integer checked)` aur `String call()` ke saath.

Har patient ka danger level 1 se 5 aur nurse ne aakhri baar kis minute check kiya; kabhi nahi to `checked` `null`. `call()` agle patient ko hata kar naam deta hai, koi na ho to `null`.

Agla patient **sabse zyada danger** wala. Barabar mein **kabhi check na hue** pehle; phir jise **sabse pehle** check kiya gaya (sabse chhota minute). Phir bhi tie ho to alphabet mein pehla naam. Saare names alag. Minute `0` asli time hai, "kabhi nahi" nahi.

Program `-` ko `null` padhta hai aur `null` par `none` print karta hai.
