Ek hostel club apne program ko hamara board game **Chaupaal** khud se khelne deta hai aur un games par ek net train karta hai. Loss girta hai, phir 0 se kaafi upar ruk jaata hai. Training kharab hai, ya is data par koi bhi net isse achha kar hi nahi sakta? Faisla karne wala number tum nikaaloge.

Board mein `n` rows aur `n` columns hain. `M` records hain. Record `i` mein hai

- `boards[i]`, shape `(n, n)`: `1` player 1 ka stone, `-1` player 2 ka stone, `0` khaali cell;
- `mover[i]`: kiski chaal hai, `1` ya `-1`;
- `visits[i]`, lambai `n * n + 1`: search ne har chaal kitni baar aazmayi. Pehle `n * n` numbers cells ke hain, row by row, aakhri number **pass** ka (koi stone nahi);
- `winner[i]`: ye game ant mein kisne jeeta, `1` ya `-1`, ya draw ke liye `0`.

**Training ki rows.**

1. Net hamesha chalne wale ki taraf se dekhta hai: apne stones `1` hain, doosre ke `-1`. Use ye nahi pata chalta ki wo kaun sa player hai.
2. Value target $z$ `1` hai agar chalne wala game jeeta, `-1` agar haara, draw par `0`. Policy target $\pi$ har chaal ki visits ka hissa hai.
3. Chaupaal ke rules har taraf se ek jaise dikhte hain. Isliye har record **8 rows** deta hai: board jaisa hai, 90, 180 aur 270 degree ghuma hua, aur in chaaron ki mirror image. Chaal apne cell ke saath ghoomti hai; pass, pass hi rehta hai. Saari 8 rows rakhi jaati hain, tab bhi jab inmein se kuch boards ek jaise dikhen.

**Loss.** Kisi board par net ek value $v$ deta hai aur $n^2 + 1$ chaalon par chances $p$, jinka sum 1 hai. Ek row ka loss hai

$$(z - v)^2 - \sum_a \pi_a \log p_a$$

natural logarithm ke saath; $\pi_a = 0$ wali chaal kuch nahi jodti. Data ka loss saari $8M$ rows ka mean hai.

Ek perfect net socho: wo kisi bhi board par koi bhi jawab de sakta hai, uske size ki koi limit nahi. Bas ek cheez use baandhti hai: **ek hi board** par wo har baar wahi jawab deta hai.

**`lowest_loss(boards, mover, visits, winner)` likho.** Teen cheezein return karo: $8M$ rows mein kitne alag boards hain, aur data ke sabse kam mumkin loss ke do hisse, pehle value wala, phir policy wala. Inputs ko mat badalna.
