Ek gaon mein kabhi gol deewar thi. Aaj survey mein `n` pattharon ki jagah hai, district map par centimetre mein whole numbers. Kuch patthar abhi bhi deewar par hain, baaki kahin bhi phenke gaye hain. Deewar dhoondho.

Pattharon ke `m` triples diye hain. Har triple ke teen pattharon se guzarne wala circle lo, centre $(a, b)$ aur radius $r$.

- Jis triple ke patthar ek seedhi line par hon, ya do patthar ek hi jagah hon, uska circle nahi hai: use chhodo.
- `widest` se bade radius wala circle chhodo.
- Centre se $d$ doori wala patthar circle ko **support** karta hai jab $|d - r| \le$ `slack`.

Sabse achha circle wo hai jiske supporters sabse zyada hon; kai barabar hon to jiska triple pehle aata hai. Ab uske triple ko bhool jao aur **uske saare supporters** $(x_j, y_j)$ par naya circle fit karo: wo $a$, $b$, $r$ jo is jod ko sabse chhota banayein.

$$\sum_j \left((x_j - a)^2 + (y_j - b)^2 - r^2\right)^2$$

**`find_wall(stones, triples, slack, widest)` likho.** `stones` ka shape `(n, 2)` hai, `triples` ka `(m, 3)` jisme patthar ke number 0 se hain; dono mein whole numbers hain. Naye circle ke $a$, $b$, $r$ aur sabse achhe circle ke supporters ki ginti return karo. Agar har triple chhoot jaaye to `0, 0, 0, 0` return karo.

Map ki jagah origin se das lakh centimetre door ho sakti hai, phir bhi jawab `0.000001` tak sahi hona chahiye, absolute ya relative.
