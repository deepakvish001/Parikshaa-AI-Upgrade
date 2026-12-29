`n` stations ka k-d tree banao aur har phone ke `k` sabse paas wale dhoondho, visit kiye nodes ginte hue. Har node mein **ek** station aur ek **fence** hai jo map ko ek axis par uski value par kaatti hai.

**Banana.** Depth $h$ wala node (root ki depth 0) axis $a = h \bmod d$ use karta hai. Uske stations ko axis $a$ ki value se sort karo; barabar mein chhota index pehle. $s$ stations hon to jagah $\lfloor s/2 \rfloor$ (0 se) wala node mein rehta hai. Usse pehle wale left child mein, baad wale right mein. Station nahi to child nahi.

**Search** phone $q$ ke liye. Stations ka rank (squared distance, index) se, chhota pehle, aur ab tak ke best `k` rakhe jaate hain. Root se shuru karo. Station $x$ wale node par:

1. Node **visited** gina jaata hai. $x$ ko best `k` mein offer karo.
2. Pehle paas wale child par jao: $q_a < x_a$ ho to left, warna right.
3. Wapas aakar doosre child par tabhi jao jab `k` se kam stations rakhe hon, ya fence **abhi** ke sabse kharab rakhe station se door na ho, jiski squared distance $w$ hai:

$$(q_a - x_a)^2 \le w$$

Jo child hai hi nahi wo visit nahi hota.

**`stations_by_tree(S, Q, k)` likho.** `S` `(n, d)` shape mein stations ka integer array hai aur `Q` `(m, d)` mein phones. Rank order mein `k` sabse paas stations ke indices wala `(m, k)` shape ka **integer array**, **aur** visit kiye nodes ki ginti wala `m` lambai ka **array return karo**. Inputs mat badalna.
