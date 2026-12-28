Ek seedhi gali mein **paani ka ek nal** lagega. Ghar $i$ position $b_i$ par hai aur din mein $w_i$ balti paani leta hai, isliye $x$ par laga nal is ghar ko $w_i |x - b_i|$ kadam dhone ka kharch deta hai.

Main pipe position $a$ par khatam hota hai. Nal usse jitna door, khudai utni mehngi, aur ye doori ke square ke saath badhta hai. Number $c$ batata hai ki ye kitna zor ka hai.

$$\text{cost}(x) = \sum_{i=1}^{n} w_i |x - b_i| + \frac{c}{2} (x - a)^2$$

**`tap_spot(b, w, a, c)` likho.** `b` aur `w` length `n` ke 1-D float arrays hain, kisi khaas kram mein nahi. Sabse kam cost wali jagah `x` aur wo cost return karo. Nal **kisi bhi real position** par lag sakta hai, do gharon ke beech ya sab gharon ke bahar bhi. Do ghar ek hi position par ho sakte hain.

$c$ hamesha 0 se bada hai, isliye sabse achhi jagah hamesha theek ek hoti hai. Inputs ko mat badalna.
