Class ki ek charcha din bhar chalti hai. Har naya speaker pehle un sabko sunta hai jo ab tak bol chuke hain, isliye 20,000 speakers par weights ki poori table 3.2 GB maangegi. Ye class apne speakers ko aise tolti hai ki aisi table ki zaroorat hi nahi padti.

Speaker `i` ke paas ek query $q_i$ aur ek key $k_i$ hai, dono mein `d` numbers, aur ek value $v_i$ jisme `m` numbers hain. Kachche weights `exp` se nahi aate. Wo ek **feature map** $\phi$ se aate hain, yaani aisa function jo list ke har number par alag se lagta hai aur jiska result hamesha 0 se bada hota hai:

$$\phi(x) = 1 + x \ \text{ for } \ x \ge 0 \qquad \phi(x) = \frac{1}{1 - x} \ \text{ for } \ x < 0$$

Listener $i$ speaker $j$ ko jo weight deta hai, aur listener $i$ ka output:

$$w_{ij} = \phi(q_i) \cdot \phi(k_j) \qquad out_i = \frac{\sum_j w_{ij} \, v_j}{\sum_j w_{ij}}$$

Yahan dot ka matlab dot product hai. Sum **usi charcha ke** speakers $j \le i$ par chalta hai (listener khud bhi, baad wala koi nahi). Kai charchaayein ek ke baad ek rakhi hain: `start[i] = 1` ka matlab hai ki jagah `i` par nayi charcha shuru hoti hai, aur `i` se pehle ki koi baat uske baad nahi suni jaati. `start[0]` hamesha 1 hai.

**`long_talk(Q, K, V, start)` likho.** `Q` aur `K` shape `(n, d)` ke float arrays hain, `V` shape `(n, m)` ka float array, aur `start` shape `(n,)` ka integer array. Shape `(n, m)` ka float array return karo. Function `phi` starter mein taiyaar hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
