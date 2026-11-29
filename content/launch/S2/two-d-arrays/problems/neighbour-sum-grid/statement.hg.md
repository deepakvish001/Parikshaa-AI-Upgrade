Rampur gaon me panchayat khet ke plots ka ek map rakhti hai, ek grid jisme `n` rows aur `m` columns hain. Har cell me is season ek plot ka **munafa** hai. Jis plot ka nuksaan hua, uska munafa **negative** hai.

Panchayat dekhna chahti hai ki har plot ke **aas-paas** ki zameen ne kaisa kiya. Har plot ke liye unhe **uske neighbours ke munafe ka sum** chahiye: wo plots jo theek uske upar, neeche, left aur right hain. Plot khud apne sum ka hissa **nahi** hai. Kinare wale plot ke neighbours kam hote hain, aur map ke bahar ki jagah kuch nahi jodti.

**Usi size ka ek naya grid print karo jisme har cell me uske neighbours ka sum ho.**

Function `neighbourSums(g)` likho. Ye grid `g` leta hai aur ek **naya** grid lautata hai. Har sum asli map ke munafe se banna chahiye, isliye kaam karte waqt `g` ko mat badlo. Uske aas-paas ka program input padhta hai aur tumhare function ka lautaya grid print karta hai.

Jis plot ka koi neighbour nahi (1 × 1 map), use 0 milta hai. Sum 0 ya negative ho sakta hai; use waise hi print karo.
