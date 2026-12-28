Weather app ke paas `n` stations hain aur use phone ke `k` sabse paas wale dhoondhne hain, sabko dekhe bina. Stations ek tree mein rakhe hain. Har node mein **ek** station aur ek **fence** hai: wo us station ki ek axis wali value par map ko kaatta hai.

**Banana.** Depth $h$ ka node (root ki depth 0 hai) axis $a = h \bmod d$ leta hai. Uske stations ko axis $a$ ki value se sort karo; barabar values chhote index se. $s$ stations hon to $\lfloor s/2 \rfloor$ jagah wala (0 se ginkar) node mein rehta hai. Usse pehle wale left child mein jaate hain, baad wale right child mein. Station nahi, to child nahi.

**Dhoondhna**, phone $q$ ke liye. Stations ka rank (squared distance, index) se hai, chhota pehle, aur ab tak mile sabse achhe `k` rakhe jaate hain. Root se shuru karo. Station $x$ wale node par:

1. Node **visited** gina jaata hai. $x$ ko sabse achhe `k` ke saamne rakho.
2. Pehle paas wale child mein jaao: $q_a < x_a$ ho to left, warna right.
3. Lautkar doosre child mein tabhi jaao jab `k` se kam stations rakhe hon, ya fence us sabse kharab station se zyada door na ho jo **abhi** rakha hai, jiski squared distance $w$ hai:

$$(q_a - x_a)^2 \le w$$

Jo child hai hi nahi, wo visit nahi hota.

**`stations_by_tree(S, Q, k)` likho.** `S` shape `(n, d)` ka integer array hai, stations; `Q` shape `(m, d)` ka, phones. Shape `(m, k)` ka integer array return karo jisme `k` sabse paas ke stations ke index rank ke kram mein hon, aur length `m` ka array jisme visit hue nodes ki ginti ho. Inputs ko mat badalna.
