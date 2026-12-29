Chennai ka ek studio apni filmon ke subtitles ek translation model ko bhejta hai. Contract mein roz sirf utni hi lines allowed hain, aur doosri teams bhi kuch use karti hain, isliye har din ki apni limit hai. March mein studio ne nau filmon ka waada kiya aur aakhri hafte mein pata chala ki do late hongi. Ms. Revathi ko **aaj hi** plan chahiye jo bataye ki kin filmon ko mana karna hai.

**`plan_films(limits, films)` likho.** `limits[d]` batata hai ki din `d` ko hum kitni lines bhej sakte hain; din `0` aaj hai. `films` us order mein list hai jisme studio se poocha gaya. Har film ka `name` hai, `lines` ki ginti, `ready` (pehla din jab uski lines bhej sakte hain) aur `due` (aisa aakhri din). Film ko tukdon mein kai dinon par bhej sakte hain, kisi bhi matra mein. Jo lines us din use nahi hui wo gayi.

**Pehle, kaun accept hoga.** Filmon ko diye gaye order mein dekho. Film ko accept karo agar **koi aisa** plan hai jisme wo aur **uske pehle accept hui saari filmein** time par poori bheji jaayein. Wo plan pehle ki filmon ko un dinon se hata sakta hai jo tumne soche the. Warna mana karo, aur agli film dekho. Mana ki hui film ko ek bhi line nahi milti.

**Phir accept hui filmon ka plan.** Har din limit aise use karo: accept hui filmon mein jo ready hain aur poori nahi hui, unme sabse chhote `due` wali pehle bhejo (`due` barabar: jo `films` mein pehle hai), jitni lines uski bachi hain ya jitni din allow kare; phir agli, jab tak din ki limit khatam na ho ya kuch baaki na rahe. Is tareeke se har accept hui film time par poori hoti hai.

Ek dict return karo: `refused`, naam `films` ke order mein, aur `days`, har din ke liye ek dict: film ke naam se us din bheji gayi lines, sirf jahan wo 0 se zyada hon.
