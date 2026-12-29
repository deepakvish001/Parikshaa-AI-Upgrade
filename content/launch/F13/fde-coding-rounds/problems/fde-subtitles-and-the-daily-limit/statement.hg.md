Tay karo ki kaunsi filmein time par translate ho sakti hain, baaki ko mana karo, aur har din ka plan banao. **`plan_films(limits, films)` likho.**

Ek studio apni filmon ke subtitles ek translation model ko bhejta hai, jo roz sirf utni hi lines leta hai. Pichhli baar usne nau filmon ka waada kiya aur do late hui. Is baar Ms. Revathi time par mana karna chahti hain.

**Input**

- `limits[d]`: din `d` ko hum kitni lines bhej sakte hain. Din `0` aaj hai. Jo lines us din use nahi hui wo gayi.
- `films`: us order me list jisme studio se poochha gaya. Har film ka `name` hai, `lines` ki ginti, `ready` (pehla din jab uski lines bhej sakte hain) aur `due` (aisa aakhri din). Film ko tukdon me kai dinon par bhej sakte hain, kisi bhi matra me.

**Pehle, kaun accept hoga**

1. Filmon ko diye gaye order me dekho.
2. Film ko accept karo agar **koi aisa** plan hai jisme wo aur **uske pehle accept hui saari filmein** time par poori bheji jaayein. Wo plan pehle ki filmon ko un dinon se hata sakta hai jo tumne soche the.
3. Warna mana karo, aur agli film dekho. Mana ki hui film ko ek bhi line nahi milti.

**Phir accept hui filmon ka plan**

Har din wo accept hui filmein dekho jo ready hain aur poori nahi hui. Sabse chhote `due` wali pehle bhejo (`due` barabar: jo `films` me pehle hai), jitni lines uski bachi hain ya jitni din allow kare. Phir agli, jab tak din ki limit khatam na ho ya kuch baaki na rahe. Is tareeke se har accept hui film time par poori hoti hai.

**Ek dict return karo**: `refused`, naam `films` ke order me, aur `days`, har din ke liye ek dict: film ke naam se us din bheji gayi lines, sirf jahan wo 0 se zyada hon.
