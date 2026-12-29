Tumhe `n` rows aur `m` columns ka grid milta hai. Har cell me ek plot ka **profit** hai, aur loss **negative** hai. Har plot ke liye uske **padosiyon ke profits ka sum** nikaalo: upar, neeche, left aur right wale plots. Plot khud apne sum me **nahi** ginta. Edge wale plot ke padosi kam hote hain, aur map ke bahar ki jagah kuch nahi jodti.

**Usi size ka ek naya grid print karo jisme har cell me uske neighbours ka sum ho.**

Function `neighbourSums(g)` likho. Ye grid `g` leta hai aur ek **naya** grid lautata hai. Har sum asli map ke munafe se banna chahiye, isliye kaam karte waqt `g` ko mat badlo. Uske aas-paas ka program input padhta hai aur tumhare function ka lautaya grid print karta hai.

Jis plot ka koi neighbour nahi (1 × 1 map), use 0 milta hai. Sum 0 ya negative ho sakta hai; use waise hi print karo.
