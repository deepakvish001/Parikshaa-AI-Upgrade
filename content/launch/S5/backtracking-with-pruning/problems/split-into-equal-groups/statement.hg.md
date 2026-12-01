Indore ki Sharma Sweets me Diwali ka hafta hai. Sharma uncle ne mithai ke `n` dibbe pack kiye hain, aur dibba `i` ka wajan `w_i` gram hai. Ek parivaar ne saare dibbe `k` rishtedaaron ke liye order kiye hain. Har rishtedaar ko **barabar total wajan** milna chahiye, aur koi dibba khola nahi jaata: har dibba poora ek hi rishtedaar ke paas jaata hai.

**Kya dibbon ko barabar total wale `k` groups me baanta ja sakta hai? Agar haan, to `YES` aur ek aisi grouping print karo. Agar nahi, to `NO` print karo.**

Kai groupings chal sakti hain, isliye hum tay karte hain ki kaun si print karni hai:

- Dibbon ko sabse bhaari se sabse halke tak line me lagao. Barabar wajan wale dibbe input ka kram rakhte hain (dibba 1 dibbe 3 se pehle).
- Is line me neeche chalte hue har dibbe ko `1` se `k` tak ek group number do.
- Saari sahi groupings me se wo print karo jiske group numbers, is line ke saath padhne par, **dictionary order me sabse chhote** hon.

Ye theek wahi grouping hai jo neeche wali search sabse pehle dhoondhti hai, isliye tumhe khud groupings ki tulna nahi karni. Isme sabse bhaari dibba hamesha group `1` me hota hai.

Search ko ek recursive function `place(p, ...)` se likho. Ye line ke `p`-ve dibbe ko ek group deta hai aur dibba `p + 1` ke liye khud ko bulata hai. Groups ko `1, 2, ..., k` ke kram me try karo, aur prune karo:

- Search se pehle, agar `k` total wajan ko divide nahi karta, to jawab `NO` hai. Warna har group ka wajan `target = total / k` hona chahiye.
- Agar koi dibba `target` se bhaari hai, to jawab `NO` hai.
- Kabhi kisi dibbe ko aise group me mat daalo jo `target` paar kar jaaye.
- **Symmetry:** saare khaali groups ek jaise dikhte hain. Ek dibbe ke liye sirf pehla khaali group try karo aur baaki khaali groups chhod do.

`splitGroups(w, k)` likho (Python aur C me: `split_groups`) jo ye checks aur search chalata hai, aur har dibbe ka group lautata hai, ya split na ho to kuch nahi.

Groups ko dibbon ke **input kram** me print karo: pehla number dibba 1 ka group hai.
