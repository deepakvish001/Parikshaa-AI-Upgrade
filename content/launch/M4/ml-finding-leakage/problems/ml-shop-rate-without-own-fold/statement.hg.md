Siliguri ki ek kirana chain gharon tak saamaan pahunchati hai. Har purani delivery ke liye use dukaan pata hai aur ye bhi ki saamaan **wapas** aaya (1) ya nahi (0). Model ko dikhna chahiye ki dukaan kitni risky hai, isliye dukaan ke number ki jagah us dukaan ka wapsi ka rate rakha jaata hai.

Par delivery agar apne hi rate ke andar ho, to rate model ke kaan mein jawab bol deta hai. Isliye deliveries ko folds mein baanta jaata hai, aur row ka rate sirf **doosre** folds ki rows se nikalta hai.

Dukaan $s$ ki row $i$ lo jo fold $f$ mein hai, aur sirf un rows ko dekho jo fold $f$ mein **nahi** hain:

- $C$ unmein se dukaan $s$ ki rows ki ginti hai, aur $S$ ye ki unmein se kitni wapas aayin;
- $\mu$ un **sabhi** rows mein wapas aane wali rows ka hissa hai, dukaan koi bhi ho.

Ek diye hue poore number `m` ke saath, jo chhoti dukaanon ko $\mu$ ki taraf kheenchta hai, rate hai

$$r_i = \frac{S + m \cdot \mu}{C + m}$$

Agar dukaan $s$ ki fold $f$ ke bahar koi row nahi hai, to $r_i = \mu$, tab bhi jab `m` 0 ho.

**`fold_rates(shop, back, fold, m)` likho.** Pehle teen barabar lambai ke 1-D integer arrays hain. Har row ka rate ek 1-D float array mein return karo, rows ke kram mein. Kam se kam do alag folds hote hain, par kuch fold numbers ki koi row nahi bhi ho sakti. 50000 rows ho sakti hain, isliye har row ke liye sab rows dobara dekhna bahut dheema hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
