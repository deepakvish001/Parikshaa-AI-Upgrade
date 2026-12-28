Ek paani ki tanki apne tal ke chhed se khaali ho rahi hai. Physics kehti hai ki paani ki unchai ka **square root** ek hi raftaar se girta hai jab tak tanki khaali na ho, aur phir 0 rehta hai. Humare gauge mein ek fixed galti bhi hai. Isliye time $t$ par gauge ko ye dikhana chahiye:

$$m(t) = c + \left( \max(0,\ r - k t) \right)^2$$

Yahan $r$ shuru ki unchai ka root hai, $k$ batata hai ki root kitni tezi se girta hai, aur $c$ gauge ki galti hai. Hamare paas time $t_i$ par `n` readings $h_i$ hain aur aise teen numbers chahiye jinse squared misses ka sum chhota ho:

$$S(r, k, c) = \sum_{i=1}^{n} \left( h_i - m(t_i) \right)^2$$

$m$ $r$ aur $k$ ka seedhi line wala function nahi hai, isliye ek baar solve karna kaafi nahi. Ek andaaze se shuru karo aur ye step theek `steps` baar dohrao:

- Abhi ke $(r, k, c)$ par har $m(t_i)$ ki jagah uski seedhi line wali copy lo: wahan ki value, plus $r$ ke liye slope guna $r$ ka badlaav, plus $k$ aur $c$ ke liye bhi aisa hi.
- Wo teen badlaav dhoondho jinse **in copies ki** squared misses ka sum sabse chhota ho.
- Teeno badlaav poore ke poore, ek saath jodo.

Jis time par abhi ki tanki khaali hai, wahan $m$ $r$ ya $k$ ke saath nahi badalta: dono slopes wahan 0 hain.

**`fit_tank(t, h, start, steps)` likho.** `t` aur `h` ka shape `(n,)` hai aur times kisi bhi kram mein aate hain; `start` ka shape `(3,)` hai aur usme $r$, $k$, $c$ hain. Teen cheezein return karo: aakhri numbers, shape `(3,)` ka array, $S$ ki `steps + 1` values ka array (shuru mein aur har step ke baad), aur wo time jab aakhri tanki khaali hoti hai, $r / k$. Inputs ko mat badalna.

Har test mein har step ka theek ek sabse achha badlaav hota hai, aur aakhri $r$ aur $k$ 0 se upar hain. Function ke aas paas ka program cases padhta hai aur result print karta hai.
