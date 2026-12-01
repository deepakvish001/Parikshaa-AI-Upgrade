Code likhne se pehle statement ke har niyam ko ek chhoti numbered line me likho. Phir list ko upar se neeche code karo.

Ek banaya hua statement: *"Ek parking me n jagah ek line me hain. Har aane wali car sabse chhote number wali khaali jagah leti hai; koi jagah khaali na ho to car lauta di jaati hai. Departure event jagah p ko khaali karta hai. Lautaayi gayi cars ki ginti print karo, phir jo jagah abhi bhi bhari hain."*

Checklist:

1. n aur events padho.
2. `taken[1..n]` rakho, sab false, aur `turnedAway = 0`.
3. Arrival: sabse chhoti khaali p dhoondho aur mark karo. Koi na mile to `turnedAway` me 1 jodo.
4. Departure p: `taken[p]` ko false karo.
5. `turnedAway` print karo.
6. Har bhari p badhte kram me print karo. Agar koi bhari na ho to?

Line 6 ek sawaal par khatam hoti hai: list tumhe khaali jagah dikha deti hai. Output section "print -1" keh sakta hai ya khaali line maang sakta hai. Ye tumhe code se pehle pata chalta hai, Wrong Answer ke baad nahi.

> **Note:** Checklist ko code me comments ki tarah daalo, har line ke liye 1 comment.

Ye bhi likho ki statement kya **nahi** kehta. Kya departure kisi khaali jagah ka naam le sakta hai? Agar statement wada karta hai ki aisa nahi hoga, to "guaranteed" likho aur code mat jodo. Agar koi wada nahi, to use sambhaalo.
