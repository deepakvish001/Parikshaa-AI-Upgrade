Aam ka baag `r` rows aur `c` columns ke crossings ka map hai. Crossing khula (`.`) hai, ya usme jhopdi (`*`) hai, ya wo paani ke neeche (`#`) hai. Row ya column me saath wale har do crossings ko ek lane jodti hai. Har lane ka ek cost hai: ek baar chalne me lagne wala lamp ka tel, dono directions me barabar. Paani wale crossing par koi khada nahi ho sakta, isliye use chhoone wali lanes use nahi ho saktin.

Har raat chowkidar ek **round** lagata hai: wo ek crossing se shuru karta hai, lanes par chalta hai aur usi crossing par khatam karta hai jahan se shuru kiya tha. Use har jhopdi se kam se kam ek baar guzarna hai. Wo ek lane ko kai baar, kisi bhi direction me use kar sakta hai, aur har baar uska cost deta hai. Wo ek crossing se bhi kai baar guzar sakta hai.

Round ka **plan** har lane ke liye batata hai ki us par kitni baar chala gaya, dono directions milakar. Jin do rounds ke numbers same hain unka plan same hai, chahe lanes kisi aur order me chali gayi hon.

**Round ka sabse chhota cost batao, aur is cost wale alag plans ki ginti, modulo `1000000007`.**

Function `watchmanRound(r, c, field, across, down)` likho (Python aur C me: `watchman_round`) jo cost aur plans ki ginti lautaye, ya bataye ki koi round nahi hai.
