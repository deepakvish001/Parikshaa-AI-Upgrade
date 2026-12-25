Hospital ke waiting room mein har patient ka danger level 1 se 5 hai aur wo minute jab nurse ne use aakhri baar check kiya. Naya patient shayad abhi tak check hi na hua ho.

**Class `WaitingRoom` likho** do methods ke saath. `void arrive(String name, int danger, Integer checked)` patient jodta hai; agar kisi nurse ne check nahi kiya to `checked` `null` hai. `String call()` agle patient ko hata kar naam return karta hai, ya koi wait na kar raha ho to `null`.

Agla patient wo hai jiska **danger sabse zyada** hai. Danger barabar ho to **kabhi check na hue** patients pehle; unke baad jise **sabse pehle** check kiya gaya tha (sabse chhota minute). Phir bhi tie ho to alphabet mein pehla naam. Saare naam alag hain. Minute `0` asli time hai, "kabhi nahi" nahi.

Program `-` ko `null` padhta hai aur `call` `null` de to `none` print karta hai.
