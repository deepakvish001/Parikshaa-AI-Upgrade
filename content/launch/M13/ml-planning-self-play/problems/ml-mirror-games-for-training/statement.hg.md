Self-play records se 8 symmetries wali training rows banao, aur wo sabse kam loss nikaalo jo koi bhi net in par paa sakta hai.

**`lowest_loss(boards, mover, visits, winner)` likho.** `n` by `n` board par `M` records:

- `boards[i]` `(n, n)`: `1` player 1 ka stone, `-1` player 2 ka, `0` khaali;
- `mover[i]`: kiski chaal, `1` ya `-1`;
- `visits[i]`, length `n * n + 1`: har move par search visits: cells row-row, phir **pass**;
- `winner[i]`: `1`, `-1`, ya `0` (draw).

**Rows.**

1. Mover ki nazar se: apne stones `1`, doosre ke `-1`; net ko player ki pehchaan nahi milti.
2. Value target $z$: mover jeeta to `1`, haara to `-1`, draw `0`. Policy target $\pi$: har move ki visits ka share.
3. Har record **8 rows** deta hai: board, 90, 180 aur 270 degrees ghumaya, aur in chaaron ka mirror. Moves apne cells ke saath ghoomte hain; pass pass hi rehta hai. Saari 8 rows rakhi jaati hain, kuch same dikhein tab bhi.

Ek row ka **loss**, jab net value $v$ aur $n^2 + 1$ moves par chances $p$ de:

$$(z - v)^2 - \sum_a \pi_a \log p_a$$

(natural log; $\pi_a = 0$ kuch nahi jodta). Data loss saari $8M$ rows ka mean hai. Perfect net kuch bhi jawab de sakta hai, par **same board ke liye same jawab** dena padta hai.

Rows mein kitne alag boards hain, aur sabse kam mumkin loss ka value part aur policy part **return karo**. Inputs ko mat badalna.
