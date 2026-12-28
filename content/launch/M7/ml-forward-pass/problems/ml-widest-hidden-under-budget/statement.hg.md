Patiala mein Harpreet ki mithai ki dukaan har dabbe ko ek network se jaanchti hai, jo purane tablet par chalta hai. Tablet mein zyada se zyada `budget` parameters aa sakte hain. **Parameter** ek store kiya hua number hai: weight ya bias.

Network mein `d` inputs hain, phir `depth` hidden layers jinme sab mein barabar units `h` hain, phir `c` units ki output layer. Har layer apne se pehle wali se judi hai, isliye `p` inputs aur `q` units wali layer mein $p \cdot q$ weights hote hain. Agar `bias` 1 ho, to har layer, output layer bhi, apne har unit ke liye ek number aur rakhti hai. Agar `bias` 0 ho, to kisi layer mein bias nahi hai.

**`widest_hidden(d, c, depth, bias, budget)` likho.** Do whole numbers return karo: sabse bada `h` jiske liye network ke saare parameters budget mein aa jaayein, aur tab budget mein kitni jagah bachti hai. Agar `h = 1` bhi na aaye, to koi network store nahi hota: `0` aur poora `budget` return karo.

Saare jawab exact whole numbers hain, aur budget $10^{18}$ jitna bada ho sakta hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
